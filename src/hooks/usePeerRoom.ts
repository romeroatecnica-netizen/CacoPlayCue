import {useCallback, useEffect, useRef, useState} from 'react';
import Peer, {type DataConnection} from 'peerjs';
import {CANONICAL_ORIGIN, type LangCode} from '../config/seo';
import {
  assignRolesDeterministically,
  calculateRoundPoints,
  generateSeed,
  type PlayerAssignment,
  type RoleType,
  type RoundDuration,
} from '../utils/gameEngine';

const PEER_PREFIX = 'cacoplaycue-room-';
const ROOM_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ';

export interface RoomPlayer {
  id: string;
  name: string;
  seatIndex: number;
  isHost: boolean;
}

export interface LiveFeedEntry {
  id: string;
  senderName: string;
  kind: 'question' | 'statement' | 'message' | 'zone';
  text: string;
  zoneId?: string;
  timestamp: string;
}

export interface PrivateRolePayload {
  seatIndex: number;
  role: RoleType;
  alibiLineIndex: number;
  clueIndex: number;
}

export interface ResolvedRoundPayload {
  accusedSeatIndex: number;
  accuserName: string;
  didCatchThief: boolean;
  pointsEarned: number;
  revealedRoles: PlayerAssignment[];
}

export interface PublicRoomState {
  roomCode: string;
  caseId: string;
  duration: RoundDuration;
  secondsRemaining: number;
  timerRunning: boolean;
  roundNumber: number;
  roundStarted: boolean;
  activeTurnIndex: number;
  players: RoomPlayer[];
  feed: LiveFeedEntry[];
  highlightedZoneId: string | null;
  resolved: ResolvedRoundPayload | null;
}

export type RoomStatus = 'idle' | 'connecting' | 'connected' | 'error';

export type RoomErrorCode =
  | 'invalid-code'
  | 'peer-unavailable'
  | 'connection-lost'
  | 'room-full'
  | 'generic';

type PeerMessage =
  | {type: 'room:join'; name: string}
  | {type: 'room:state'; state: PublicRoomState}
  | {type: 'role:private'; payload: PrivateRolePayload}
  | {type: 'room:error'; code: RoomErrorCode}
  | {type: 'action:chat'; entry: LiveFeedEntry}
  | {type: 'action:zone'; zoneId: string; senderName: string}
  | {type: 'action:turn'}
  | {type: 'action:accuse'; seatIndex: number; accuserName: string}
  | {type: 'timer:sync'; secondsRemaining: number; timerRunning: boolean};

export function generateRoomCode(): string {
  const bytes = new Uint8Array(5);
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < 5; i++) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  let code = '';
  for (let i = 0; i < 5; i++) {
    code += ROOM_ALPHABET[bytes[i] % ROOM_ALPHABET.length];
  }
  return code;
}

export function extractRoomCodeFromHash(hash: string): string | null {
  if (!hash) return null;
  const match = hash.match(/room=([A-Za-z]{5})/i);
  if (match && match[1]) {
    return match[1].toUpperCase();
  }
  return null;
}

export function normalizeRoomCode(raw: string): string {
  return raw.replace(/[^A-Za-z]/g, '').toUpperCase().slice(0, 5);
}

export function buildRoomShareUrl(roomCode: string, lang: LangCode): string {
  const query = lang !== 'en' ? `?lang=${lang}` : '';
  return `${CANONICAL_ORIGIN}/${query}#room=${roomCode}`;
}

export function usePeerRoom(options: {
  initialCaseId: string;
  initialDuration: RoundDuration;
  getDifficulty: (caseId: string) => 'standard' | 'tricky' | 'master';
  onRoundResolved?: (won: boolean, points: number, caseId: string) => void;
  onSoundCue?: (kind: 'reveal' | 'turn' | 'win' | 'miss' | 'alarm') => void;
}) {
  const {initialCaseId, initialDuration, getDifficulty, onRoundResolved, onSoundCue} = options;

  const [status, setStatus] = useState<RoomStatus>('idle');
  const [errorCode, setErrorCode] = useState<RoomErrorCode | null>(null);
  const [isHost, setIsHost] = useState<boolean>(false);
  const [myPeerId, setMyPeerId] = useState<string>('');
  const [roomState, setRoomState] = useState<PublicRoomState | null>(null);
  const [myRole, setMyRole] = useState<PrivateRolePayload | null>(null);

  const peerRef = useRef<Peer | null>(null);
  const hostConnRef = useRef<DataConnection | null>(null);
  const clientConnsRef = useRef<Map<string, DataConnection>>(new Map());
  const roomStateRef = useRef<PublicRoomState | null>(null);
  const secretAssignmentsRef = useRef<PlayerAssignment[]>([]);
  const myNameRef = useRef<string>('Player 1');

  useEffect(() => {
    roomStateRef.current = roomState;
  }, [roomState]);

  const cleanupPeer = useCallback(() => {
    if (hostConnRef.current) {
      try {
        hostConnRef.current.close();
      } catch {
        // Ignore close error
      }
      hostConnRef.current = null;
    }
    clientConnsRef.current.forEach((conn) => {
      try {
        conn.close();
      } catch {
        // Ignore close error
      }
    });
    clientConnsRef.current.clear();
    if (peerRef.current) {
      try {
        peerRef.current.destroy();
      } catch {
        // Ignore destroy error
      }
      peerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      cleanupPeer();
    };
  }, [cleanupPeer]);

  const broadcastState = useCallback((nextState: PublicRoomState) => {
    roomStateRef.current = nextState;
    setRoomState(nextState);
    const msg: PeerMessage = {type: 'room:state', state: nextState};
    clientConnsRef.current.forEach((conn) => {
      if (conn.open) {
        conn.send(msg);
      }
    });
  }, []);

  const broadcastTimer = useCallback((secondsRemaining: number, timerRunning: boolean) => {
    const msg: PeerMessage = {type: 'timer:sync', secondsRemaining, timerRunning};
    clientConnsRef.current.forEach((conn) => {
      if (conn.open) {
        conn.send(msg);
      }
    });
  }, []);

  // Host authoritative timer loop
  useEffect(() => {
    if (!isHost || status !== 'connected' || !roomState?.timerRunning) return;

    const id = window.setInterval(() => {
      const current = roomStateRef.current;
      if (!current || !current.timerRunning) return;

      const nextSeconds = Math.max(0, current.secondsRemaining - 1);
      const stillRunning = nextSeconds > 0;
      const updated: PublicRoomState = {
        ...current,
        secondsRemaining: nextSeconds,
        timerRunning: stillRunning,
      };
      roomStateRef.current = updated;
      setRoomState(updated);
      broadcastTimer(nextSeconds, stillRunning);

      if (nextSeconds === 0) {
        onSoundCue?.('alarm');
      }
    }, 1000);

    return () => window.clearInterval(id);
  }, [isHost, status, roomState?.timerRunning, broadcastTimer, onSoundCue]);

  const appendFeedIdempotent = useCallback(
    (entry: LiveFeedEntry) => {
      const current = roomStateRef.current;
      if (!current) return;
      if (current.feed.some((f) => f.id === entry.id)) return;
      broadcastState({
        ...current,
        highlightedZoneId: entry.zoneId ?? current.highlightedZoneId,
        feed: [...current.feed, entry].slice(-40),
      });
    },
    [broadcastState],
  );

  const resolveAccusationAuthoritatively = useCallback(
    (seatIndex: number, accuserName: string) => {
      const current = roomStateRef.current;
      const secrets = secretAssignmentsRef.current;
      if (!current || !current.roundStarted || current.resolved || secrets.length === 0) return;

      const accused = secrets[seatIndex];
      if (!accused) return;

      const didCatchThief = accused.role === 'thief';
      const pointsEarned = didCatchThief
        ? calculateRoundPoints(
            getDifficulty(current.caseId),
            current.secondsRemaining,
            1,
          )
        : 0;

      const nextState: PublicRoomState = {
        ...current,
        timerRunning: false,
        resolved: {
          accusedSeatIndex: seatIndex,
          accuserName,
          didCatchThief,
          pointsEarned,
          revealedRoles: secrets,
        },
      };
      broadcastState(nextState);
      onSoundCue?.(didCatchThief ? 'win' : 'miss');
      onRoundResolved?.(didCatchThief, pointsEarned, current.caseId);
    },
    [broadcastState, getDifficulty, onRoundResolved, onSoundCue],
  );

  const handleHostIncomingMessage = useCallback(
    (conn: DataConnection, msg: PeerMessage) => {
      const current = roomStateRef.current;
      if (!current) return;

      if (msg.type === 'room:join') {
        const cleanName = msg.name.trim().slice(0, 24) || `Player ${current.players.length + 1}`;
        const exists = current.players.find((p) => p.id === conn.peer);
        if (exists) {
          const updatedPlayers = current.players.map((p) =>
            p.id === conn.peer ? {...p, name: cleanName} : p,
          );
          broadcastState({...current, players: updatedPlayers});
          return;
        }

        if (current.players.length >= 6) {
          conn.send({type: 'room:error', code: 'room-full'} satisfies PeerMessage);
          window.setTimeout(() => conn.close(), 150);
          return;
        }

        const nextPlayers: RoomPlayer[] = [
          ...current.players,
          {
            id: conn.peer,
            name: cleanName,
            seatIndex: current.players.length,
            isHost: false,
          },
        ];
        broadcastState({...current, players: nextPlayers});
        return;
      }

      if (msg.type === 'action:chat') {
        appendFeedIdempotent(msg.entry);
        return;
      }

      if (msg.type === 'action:zone') {
        broadcastState({
          ...current,
          highlightedZoneId: msg.zoneId,
        });
        return;
      }

      if (msg.type === 'action:turn') {
        if (current.players.length === 0) return;
        broadcastState({
          ...current,
          activeTurnIndex: (current.activeTurnIndex + 1) % current.players.length,
        });
        onSoundCue?.('turn');
        return;
      }

      if (msg.type === 'action:accuse') {
        resolveAccusationAuthoritatively(msg.seatIndex, msg.accuserName);
      }
    },
    [appendFeedIdempotent, broadcastState, onSoundCue, resolveAccusationAuthoritatively],
  );

  const createRoom = useCallback(
    (playerName: string, caseId = initialCaseId, duration = initialDuration) => {
      cleanupPeer();
      setErrorCode(null);
      setStatus('connecting');
      setMyRole(null);

      const cleanName = playerName.trim().slice(0, 24) || 'Host';
      myNameRef.current = cleanName;

      const attemptCreate = (retriesLeft: number) => {
        const roomCode = generateRoomCode();
        const peer = new Peer(`${PEER_PREFIX}${roomCode}`);
        peerRef.current = peer;

        peer.on('open', (id) => {
          setIsHost(true);
          setMyPeerId(id);
          setStatus('connected');

          const initial: PublicRoomState = {
            roomCode,
            caseId,
            duration,
            secondsRemaining: duration,
            timerRunning: false,
            roundNumber: 0,
            roundStarted: false,
            activeTurnIndex: 0,
            players: [{id, name: cleanName, seatIndex: 0, isHost: true}],
            feed: [],
            highlightedZoneId: null,
            resolved: null,
          };
          roomStateRef.current = initial;
          setRoomState(initial);

          if (typeof window !== 'undefined') {
            const url = new URL(window.location.href);
            url.hash = `room=${roomCode}`;
            window.history.replaceState({}, '', url.toString());
          }
        });

        peer.on('connection', (conn) => {
          clientConnsRef.current.set(conn.peer, conn);

          conn.on('data', (raw) => {
            if (raw && typeof raw === 'object' && 'type' in raw) {
              handleHostIncomingMessage(conn, raw as PeerMessage);
            }
          });

          const removePeer = () => {
            clientConnsRef.current.delete(conn.peer);
            const cur = roomStateRef.current;
            if (!cur) return;
            const filtered = cur.players
              .filter((p) => p.id !== conn.peer)
              .map((p, idx) => ({...p, seatIndex: idx}));
            broadcastState({...cur, players: filtered});
          };

          conn.on('close', removePeer);
          conn.on('error', removePeer);
        });

        peer.on('error', (err) => {
          if (err.type === 'unavailable-id' && retriesLeft > 0) {
            cleanupPeer();
            attemptCreate(retriesLeft - 1);
            return;
          }
          setStatus('error');
          setErrorCode('generic');
        });
      };

      attemptCreate(2);
    },
    [broadcastState, cleanupPeer, handleHostIncomingMessage, initialCaseId, initialDuration],
  );

  const joinRoom = useCallback(
    (rawCode: string, playerName: string) => {
      const code = normalizeRoomCode(rawCode);
      if (code.length !== 5) {
        setStatus('error');
        setErrorCode('invalid-code');
        return;
      }

      cleanupPeer();
      setErrorCode(null);
      setStatus('connecting');
      setIsHost(false);
      setMyRole(null);

      const cleanName = playerName.trim().slice(0, 24) || 'Player';
      myNameRef.current = cleanName;

      const peer = new Peer();
      peerRef.current = peer;

      peer.on('open', (id) => {
        setMyPeerId(id);
        const conn = peer.connect(`${PEER_PREFIX}${code}`, {reliable: true});
        hostConnRef.current = conn;

        conn.on('open', () => {
          setStatus('connected');
          conn.send({type: 'room:join', name: cleanName} satisfies PeerMessage);

          if (typeof window !== 'undefined') {
            const url = new URL(window.location.href);
            url.hash = `room=${code}`;
            window.history.replaceState({}, '', url.toString());
          }
        });

        conn.on('data', (raw) => {
          if (!raw || typeof raw !== 'object' || !('type' in raw)) return;
          const msg = raw as PeerMessage;

          if (msg.type === 'room:state') {
            const prev = roomStateRef.current;
            setRoomState(msg.state);
            roomStateRef.current = msg.state;

            if (msg.state.resolved && !prev?.resolved) {
              onSoundCue?.(msg.state.resolved.didCatchThief ? 'win' : 'miss');
              onRoundResolved?.(
                msg.state.resolved.didCatchThief,
                msg.state.resolved.pointsEarned,
                msg.state.caseId,
              );
            }
          } else if (msg.type === 'role:private') {
            setMyRole(msg.payload);
            onSoundCue?.('reveal');
          } else if (msg.type === 'timer:sync') {
            setRoomState((prev) =>
              prev
                ? {
                    ...prev,
                    secondsRemaining: msg.secondsRemaining,
                    timerRunning: msg.timerRunning,
                  }
                : prev,
            );
            if (msg.secondsRemaining === 0) {
              onSoundCue?.('alarm');
            }
          } else if (msg.type === 'room:error') {
            setStatus('error');
            setErrorCode(msg.code);
            cleanupPeer();
          }
        });

        conn.on('close', () => {
          setStatus((prev) => (prev === 'error' ? 'error' : 'error'));
          setErrorCode((prev) => prev ?? 'connection-lost');
        });

        conn.on('error', () => {
          setStatus('error');
          setErrorCode('peer-unavailable');
        });
      });

      peer.on('error', (err) => {
        setStatus('error');
        if (err.type === 'peer-unavailable') {
          setErrorCode('peer-unavailable');
        } else {
          setErrorCode('generic');
        }
      });
    },
    [cleanupPeer, onRoundResolved, onSoundCue],
  );

  const leaveRoom = useCallback(() => {
    cleanupPeer();
    setStatus('idle');
    setErrorCode(null);
    setIsHost(false);
    setRoomState(null);
    roomStateRef.current = null;
    secretAssignmentsRef.current = [];
    setMyRole(null);

    if (typeof window !== 'undefined' && extractRoomCodeFromHash(window.location.hash)) {
      const url = new URL(window.location.href);
      url.hash = '';
      window.history.replaceState({}, '', url.toString());
    }
  }, [cleanupPeer]);

  const dealOnlineRound = useCallback(
    (nextCaseId: string, nextDuration: RoundDuration) => {
      const current = roomStateRef.current;
      if (!isHost || !current || current.players.length < 2) return;

      const seed = generateSeed();
      const names = current.players.map((p) => p.name);
      const assignments = assignRolesDeterministically(seed, current.players.length, names);
      secretAssignmentsRef.current = assignments;

      // Host receives their own role privately in local state
      const hostAssignment = assignments[0];
      setMyRole({
        seatIndex: 0,
        role: hostAssignment.role,
        alibiLineIndex: hostAssignment.alibiLineIndex,
        clueIndex: hostAssignment.clueIndex,
      });

      // Each connected guest ONLY receives their own private role over their DataConnection
      current.players.forEach((player, seatIdx) => {
        if (player.isHost) return;
        const conn = clientConnsRef.current.get(player.id);
        const assigned = assignments[seatIdx];
        if (conn && conn.open && assigned) {
          conn.send({
            type: 'role:private',
            payload: {
              seatIndex: seatIdx,
              role: assigned.role,
              alibiLineIndex: assigned.alibiLineIndex,
              clueIndex: assigned.clueIndex,
            },
          } satisfies PeerMessage);
        }
      });

      broadcastState({
        ...current,
        caseId: nextCaseId,
        duration: nextDuration,
        secondsRemaining: nextDuration,
        timerRunning: false,
        roundNumber: current.roundNumber + 1,
        roundStarted: true,
        activeTurnIndex: 0,
        highlightedZoneId: null,
        resolved: null,
      });
      onSoundCue?.('reveal');
    },
    [broadcastState, isHost, onSoundCue],
  );

  const toggleOnlineTimer = useCallback(() => {
    const current = roomStateRef.current;
    if (!isHost || !current) return;
    const nextRunning = !current.timerRunning;
    broadcastState({...current, timerRunning: nextRunning});
  }, [broadcastState, isHost]);

  const resetOnlineTimer = useCallback(
    (durationOverride?: RoundDuration) => {
      const current = roomStateRef.current;
      if (!isHost || !current) return;
      const dur = durationOverride ?? current.duration;
      broadcastState({
        ...current,
        duration: dur,
        secondsRemaining: dur,
        timerRunning: false,
      });
    },
    [broadcastState, isHost],
  );

  const changeOnlineCase = useCallback(
    (nextCaseId: string) => {
      const current = roomStateRef.current;
      if (!isHost || !current) return;
      secretAssignmentsRef.current = [];
      setMyRole(null);
      broadcastState({
        ...current,
        caseId: nextCaseId,
        secondsRemaining: current.duration,
        timerRunning: false,
        roundStarted: false,
        highlightedZoneId: null,
        resolved: null,
      });
    },
    [broadcastState, isHost],
  );

  const nextOnlineTurn = useCallback(() => {
    const current = roomStateRef.current;
    if (!current || current.players.length === 0) return;

    if (isHost) {
      broadcastState({
        ...current,
        activeTurnIndex: (current.activeTurnIndex + 1) % current.players.length,
      });
      onSoundCue?.('turn');
    } else if (hostConnRef.current?.open) {
      hostConnRef.current.send({type: 'action:turn'} satisfies PeerMessage);
    }
  }, [broadcastState, isHost, onSoundCue]);

  const sendLiveEntry = useCallback(
    (kind: LiveFeedEntry['kind'], text: string, zoneId?: string) => {
      const clean = text.trim().slice(0, 240);
      if (!clean) return;
      const entry: LiveFeedEntry = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        senderName: myNameRef.current,
        kind,
        text: clean,
        zoneId,
        timestamp: new Date().toISOString(),
      };

      if (isHost) {
        appendFeedIdempotent(entry);
      } else if (hostConnRef.current?.open) {
        hostConnRef.current.send({type: 'action:chat', entry} satisfies PeerMessage);
      }
    },
    [appendFeedIdempotent, isHost],
  );

  const pingOnlineZone = useCallback(
    (zoneId: string, zoneName: string, noticeTemplate: string) => {
      const notice = noticeTemplate
        .replace('{name}', myNameRef.current)
        .replace('{zone}', zoneName);

      if (isHost) {
        const current = roomStateRef.current;
        if (!current) return;
        const entry: LiveFeedEntry = {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          senderName: myNameRef.current,
          kind: 'zone',
          text: notice,
          zoneId,
          timestamp: new Date().toISOString(),
        };
        broadcastState({
          ...current,
          highlightedZoneId: zoneId,
          feed: [...current.feed, entry].slice(-40),
        });
      } else if (hostConnRef.current?.open) {
        hostConnRef.current.send({
          type: 'action:zone',
          zoneId,
          senderName: myNameRef.current,
        } satisfies PeerMessage);
        sendLiveEntry('zone', notice, zoneId);
      }
    },
    [broadcastState, isHost, sendLiveEntry],
  );

  const submitOnlineAccusation = useCallback(
    (seatIndex: number) => {
      if (isHost) {
        resolveAccusationAuthoritatively(seatIndex, myNameRef.current);
      } else if (hostConnRef.current?.open) {
        hostConnRef.current.send({
          type: 'action:accuse',
          seatIndex,
          accuserName: myNameRef.current,
        } satisfies PeerMessage);
      }
    },
    [isHost, resolveAccusationAuthoritatively],
  );

  return {
    status,
    errorCode,
    isHost,
    myPeerId,
    roomState,
    myRole,
    createRoom,
    joinRoom,
    leaveRoom,
    dealOnlineRound,
    toggleOnlineTimer,
    resetOnlineTimer,
    changeOnlineCase,
    nextOnlineTurn,
    sendLiveEntry,
    pingOnlineZone,
    submitOnlineAccusation,
  };
}
