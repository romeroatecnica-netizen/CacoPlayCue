import React, {useState} from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  Eye,
  EyeOff,
  Gavel,
  LogOut,
  MessageSquare,
  Radio,
  Send,
  Share2,
  Shield,
  Shuffle,
  UserCheck,
  Users,
  VenetianMask,
  XCircle,
} from 'lucide-react';
import type {LangCode} from '../config/seo';
import type {LocalizedCaseCopy} from '../data/cases';
import {
  buildRoomShareUrl,
  normalizeRoomCode,
  type PrivateRolePayload,
  type PublicRoomState,
  type RoomErrorCode,
  type RoomStatus,
} from '../hooks/usePeerRoom';
import type {MultiplayerCopy} from '../i18n/multiplayerContent';
import type {UiDictionary} from '../i18n/translations';
import type {RoleType} from '../utils/gameEngine';

interface PeerRoomPanelProps {
  lang: LangCode;
  t: UiDictionary;
  mp: MultiplayerCopy;
  caseCopy: LocalizedCaseCopy;
  status: RoomStatus;
  errorCode: RoomErrorCode | null;
  isHost: boolean;
  myPeerId: string;
  roomState: PublicRoomState | null;
  myRole: PrivateRolePayload | null;
  defaultPlayerName: string;
  initialJoinCode: string;
  onCreateRoom: (name: string) => void;
  onJoinRoom: (code: string, name: string) => void;
  onLeaveRoom: () => void;
  onDealRound: () => void;
  onAccuseSeat: (seatIndex: number) => void;
  onSendChat: (kind: 'question' | 'statement' | 'message', text: string) => void;
}

export const PeerRoomPanel: React.FC<PeerRoomPanelProps> = ({
  lang,
  t,
  mp,
  caseCopy,
  status,
  errorCode,
  isHost,
  myPeerId,
  roomState,
  myRole,
  defaultPlayerName,
  initialJoinCode,
  onCreateRoom,
  onJoinRoom,
  onLeaveRoom,
  onDealRound,
  onAccuseSeat,
  onSendChat,
}) => {
  const [playerName, setPlayerName] = useState<string>(defaultPlayerName);
  const [joinCode, setJoinCode] = useState<string>(initialJoinCode);
  const [roomCopied, setRoomCopied] = useState<boolean>(false);
  const [hideMyCard, setHideMyCard] = useState<boolean>(false);
  const [pendingSeat, setPendingSeat] = useState<number | null>(null);
  const [chatText, setChatText] = useState<string>('');

  const getErrorText = (code: RoomErrorCode | null): string | null => {
    if (!code) return null;
    if (code === 'invalid-code') return mp.errorInvalidCode;
    if (code === 'peer-unavailable') return mp.errorPeerUnavailable;
    if (code === 'connection-lost') return mp.errorConnectionLost;
    if (code === 'room-full') return mp.errorRoomFull;
    return mp.statusError;
  };

  const getRoleDisplay = (role: RoleType, alibiLineIndex: number) => {
    if (role === 'thief') {
      return {
        label: t.roleThief,
        clue: caseCopy.thiefBriefing,
        icon: VenetianMask,
        accentText: 'text-[#B45309]',
        surfaceBg: 'border-amber-200 bg-amber-50/70',
      };
    }
    if (role === 'police') {
      return {
        label: t.rolePolice,
        clue: caseCopy.policeBriefing,
        icon: Shield,
        accentText: 'text-[#1E40AF]',
        surfaceBg: 'border-blue-200 bg-blue-50/70',
      };
    }
    return {
      label: t.roleCitizen,
      clue: caseCopy.citizenBriefings[alibiLineIndex % caseCopy.citizenBriefings.length],
      icon: UserCheck,
      accentText: 'text-[#059669]',
      surfaceBg: 'border-emerald-200 bg-emerald-50/60',
    };
  };

  const handleCopyRoomLink = async () => {
    if (!roomState) return;
    const url = buildRoomShareUrl(roomState.roomCode, lang);
    try {
      await navigator.clipboard.writeText(url);
      setRoomCopied(true);
      window.setTimeout(() => setRoomCopied(false), 2200);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = url;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setRoomCopied(true);
      window.setTimeout(() => setRoomCopied(false), 2200);
    }
  };

  const handleWhatsAppInvite = () => {
    if (!roomState) return;
    const url = buildRoomShareUrl(roomState.roomCode, lang);
    const text = mp.whatsappRoomTemplate
      .replace('{code}', roomState.roomCode)
      .replace('{url}', url);
    window.location.assign(`https://wa.me/?text=${encodeURIComponent(text)}`);
  };

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatText.trim()) return;
    onSendChat('message', chatText);
    setChatText('');
  };

  const errorMessage = getErrorText(errorCode);

  if (status !== 'connected' || !roomState) {
    return (
      <section className="no-print rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Radio className="h-4 w-4 text-[#1E40AF]" />
            <h2 className="text-base font-bold text-slate-900">{mp.modeOnline}</h2>
          </div>
          <span className="text-xs font-medium text-slate-500">
            {status === 'connecting' ? mp.statusConnecting : mp.statusIdle}
          </span>
        </div>

        <p className="mb-4 text-xs leading-relaxed text-slate-600">
          {mp.p2pZeroCostNote}
        </p>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          <div className="md:col-span-4">
            <label
              htmlFor="mp-player-name"
              className="mb-1 block text-xs font-semibold text-slate-700"
            >
              {mp.yourNameLabel}
            </label>
            <input
              id="mp-player-name"
              type="text"
              maxLength={24}
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
              placeholder={mp.yourNamePlaceholder}
              className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm font-semibold text-slate-900 focus:border-[#1E40AF] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex items-end md:col-span-3">
            <button
              type="button"
              disabled={status === 'connecting'}
              onClick={() => onCreateRoom(playerName)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#1E40AF] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-900 disabled:opacity-60 whitespace-nowrap"
            >
              <Users className="h-4 w-4 shrink-0" />
              {mp.createRoomBtn}
            </button>
          </div>

          <div className="md:col-span-5">
            <label
              htmlFor="mp-join-code"
              className="mb-1 block text-xs font-semibold text-slate-700"
            >
              {mp.roomCodeLabel}
            </label>
            <div className="flex items-center gap-2">
              <input
                id="mp-join-code"
                type="text"
                maxLength={5}
                value={joinCode}
                onChange={(e) => setJoinCode(normalizeRoomCode(e.target.value))}
                placeholder={mp.roomCodePlaceholder}
                className="font-mono-tabular w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm font-bold uppercase tracking-widest text-slate-900 focus:border-[#1E40AF] focus:bg-white focus:outline-none"
              />
              <button
                type="button"
                disabled={status === 'connecting'}
                onClick={() => onJoinRoom(joinCode, playerName)}
                className="rounded-lg border border-[#1E40AF] bg-white px-4 py-2.5 text-xs font-semibold text-[#1E40AF] transition-colors hover:bg-blue-50 disabled:opacity-60 whitespace-nowrap shrink-0"
              >
                {mp.joinRoomBtn}
              </button>
            </div>
          </div>
        </div>

        <p className="mt-3 text-xs text-slate-500">{mp.roomCodeHint}</p>

        {errorMessage && (
          <p className="mt-2 text-xs font-semibold text-[#B45309]">{errorMessage}</p>
        )}
      </section>
    );
  }

  const resolved = roomState.resolved;
  const thiefRevealed = resolved?.revealedRoles.find((r) => r.role === 'thief');
  const policeRevealed = resolved?.revealedRoles.find((r) => r.role === 'police');

  return (
    <div className="space-y-6">
      {/* Live Room Header & WhatsApp Invite Bar */}
      <section className="no-print rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#059669]">
              <Radio className="h-4 w-4" />
              <span>{isHost ? mp.statusConnectedHost : mp.statusConnectedGuest}</span>
              <span className="text-slate-300" aria-hidden="true">
                ·
              </span>
              <span className="font-mono-tabular text-slate-700">
                {mp.playersInRoom}: {roomState.players.length}/6
              </span>
            </div>
            <div className="mt-1 flex flex-wrap items-baseline gap-2">
              <span className="text-xs font-medium text-slate-500">{mp.roomCodeLabel}:</span>
              <span className="font-mono-tabular rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-0.5 text-lg font-extrabold tracking-widest text-[#1E40AF]">
                {roomState.roomCode}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleWhatsAppInvite}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#059669] px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-700 whitespace-nowrap"
            >
              <Share2 className="h-3.5 w-3.5" />
              {mp.sendWhatsAppRoom}
            </button>

            <button
              type="button"
              onClick={handleCopyRoomLink}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-slate-800 hover:border-[#1E40AF] hover:text-[#1E40AF] whitespace-nowrap"
            >
              {roomCopied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#059669]" />
                  {mp.roomLinkCopied}
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  {mp.copyRoomLink}
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onLeaveRoom}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
            >
              <LogOut className="h-3.5 w-3.5" />
              {isHost ? mp.closeRoom : mp.leaveRoom}
            </button>
          </div>
        </div>

        {/* Host Deal / Start Round Action */}
        {isHost && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] pt-4">
            <p className="text-xs text-slate-600">
              {roomState.players.length < 2 ? mp.needTwoPlayers : mp.roomCodeHint}
            </p>
            <button
              type="button"
              disabled={roomState.players.length < 2}
              onClick={onDealRound}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#1E40AF] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap"
            >
              <Shuffle className="h-3.5 w-3.5" />
              {mp.dealOnlineRound}
            </button>
          </div>
        )}
      </section>

      {/* Resolved Verdict Banner (Synced for all players) */}
      {resolved && (
        <section
          className={`rounded-xl border p-5 ${
            resolved.didCatchThief
              ? 'border-emerald-300 bg-emerald-50/70'
              : 'border-amber-300 bg-amber-50/70'
          }`}
        >
          <div className="flex items-start gap-3">
            {resolved.didCatchThief ? (
              <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#059669]" />
            ) : (
              <XCircle className="mt-0.5 h-6 w-6 shrink-0 text-[#D97706]" />
            )}
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                {resolved.didCatchThief ? t.verdictCaughtTitle : t.verdictEscapedTitle}
              </h2>
              <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-700">
                <span>
                  {t.thiefWasLabel}:{' '}
                  <strong className="text-slate-900">{thiefRevealed?.name}</strong>
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {t.policeWasLabel}:{' '}
                  <strong className="text-slate-900">{policeRevealed?.name}</strong>
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-tabular font-bold text-[#1E40AF]">
                  {t.pointsEarnedLabel}: +{resolved.pointsEarned}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                <strong className="text-slate-900">{t.alibiContradictionLabel}:</strong>{' '}
                {caseCopy.contradictionSummary}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Private Role Card (Only visible to THIS peer) */}
      <section className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-bold text-slate-900">{mp.privateCardTitle}</h2>
          {myRole && (
            <button
              type="button"
              onClick={() => setHideMyCard((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 whitespace-nowrap"
            >
              {hideMyCard ? (
                <>
                  <Eye className="h-3.5 w-3.5" />
                  {t.revealPrivateRole}
                </>
              ) : (
                <>
                  <EyeOff className="h-3.5 w-3.5" />
                  {t.hidePrivateRole}
                </>
              )}
            </button>
          )}
        </div>

        {!roomState.roundStarted || !myRole ? (
          <div className="rounded-lg border border-dashed border-[#E2E8F0] bg-[#F8FAFC] px-4 py-6 text-center text-xs font-medium text-slate-500">
            {mp.waitingForDeal}
          </div>
        ) : hideMyCard ? (
          <div className="rounded-lg border border-dashed border-[#E2E8F0] bg-[#F8FAFC] px-4 py-6 text-center text-xs font-medium text-slate-500">
            {t.roleSecretHint}
          </div>
        ) : (
          (() => {
            const info = getRoleDisplay(myRole.role, myRole.alibiLineIndex);
            const Icon = info.icon;
            return (
              <div className={`rounded-lg border p-4 ${info.surfaceBg}`}>
                <div className="mb-1.5 flex items-center gap-2">
                  <Icon className={`h-4 w-4 shrink-0 ${info.accentText}`} />
                  <span className={`text-sm font-bold ${info.accentText}`}>{info.label}</span>
                </div>
                <p className="text-sm leading-relaxed text-slate-800">{info.clue}</p>
              </div>
            );
          })()
        )}
      </section>

      {/* Connected Suspects Roster & Accusation Controls */}
      <section className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-5">
        <h2 className="mb-3 text-base font-bold text-slate-900">{mp.otherPlayersTitle}</h2>

        {pendingSeat !== null && roomState.roundStarted && !resolved && (
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-amber-300 bg-amber-50 px-4 py-3">
            <div className="text-sm font-semibold text-slate-900">
              {t.accusePromptTitle}:{' '}
              <span className="text-[#1E40AF]">
                {roomState.players[pendingSeat]?.name}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPendingSeat(null)}
                className="rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
              >
                {t.accuseCancel}
              </button>
              <button
                type="button"
                onClick={() => {
                  onAccuseSeat(pendingSeat);
                  setPendingSeat(null);
                }}
                className="rounded-lg bg-[#1E40AF] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-blue-900 whitespace-nowrap"
              >
                {t.accuseConfirm}
              </button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {roomState.players.map((p) => {
            const isMe = p.id === myPeerId;
            const revealed = resolved?.revealedRoles[p.seatIndex];
            const revealedInfo = revealed
              ? getRoleDisplay(revealed.role, revealed.alibiLineIndex)
              : null;

            return (
              <div
                key={p.id}
                className="flex flex-col justify-between rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3.5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-sm font-bold text-slate-900">
                      <span className="font-mono-tabular text-slate-400">
                        #{String(p.seatIndex + 1).padStart(2, '0')}
                      </span>{' '}
                      {p.name}
                    </span>
                    <span className="text-[11px] font-semibold text-[#1E40AF] whitespace-nowrap">
                      {p.isHost ? mp.hostBadge : ''}
                      {p.isHost && isMe ? ' · ' : ''}
                      {isMe ? mp.youBadge : ''}
                    </span>
                  </div>

                  {revealedInfo ? (
                    <div className={`mt-2.5 rounded-md border p-2.5 ${revealedInfo.surfaceBg}`}>
                      <div className={`text-xs font-bold ${revealedInfo.accentText}`}>
                        {revealedInfo.label}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-700">
                        {revealedInfo.clue}
                      </p>
                    </div>
                  ) : (
                    <p className="mt-2 text-xs text-slate-500">{mp.hiddenDuringRound}</p>
                  )}
                </div>

                {roomState.roundStarted && !resolved && (
                  <button
                    type="button"
                    onClick={() => setPendingSeat(p.seatIndex)}
                    className="mt-3 inline-flex items-center justify-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-[#B45309] hover:bg-amber-100 whitespace-nowrap"
                  >
                    <Gavel className="h-3.5 w-3.5" />
                    {t.accuseButton}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Live WebRTC Interrogation Feed */}
      <section className="no-print rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-5">
        <h2 className="mb-3 text-base font-bold text-slate-900">{mp.liveFeedTitle}</h2>

        <div className="mb-3 max-h-56 space-y-2 overflow-y-auto rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3">
          {roomState.feed.length === 0 ? (
            <p className="py-4 text-center text-xs text-slate-500">{mp.liveFeedEmpty}</p>
          ) : (
            roomState.feed.map((entry) => (
              <div
                key={entry.id}
                className="rounded-md border border-[#E2E8F0] bg-white px-3 py-2 text-xs"
              >
                <span className="font-bold text-[#1E40AF]">{entry.senderName}: </span>
                <span className="text-slate-700">{entry.text}</span>
              </div>
            ))
          )}
        </div>

        <form onSubmit={handleSendChat} className="flex items-center gap-2">
          <div className="relative flex-1">
            <MessageSquare className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-slate-400" />
            <input
              type="text"
              maxLength={220}
              value={chatText}
              onChange={(e) => setChatText(e.target.value)}
              placeholder={mp.liveInputPlaceholder}
              className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] py-2 pr-3 pl-9 text-xs text-slate-900 focus:border-[#1E40AF] focus:bg-white focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#1E40AF] px-4 py-2 text-xs font-semibold text-white hover:bg-blue-900 whitespace-nowrap shrink-0"
          >
            <Send className="h-3.5 w-3.5" />
            {mp.sendBtn}
          </button>
        </form>
      </section>
    </div>
  );
};
