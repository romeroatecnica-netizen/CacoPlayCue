import React, {useState} from 'react';
import {Check, ShieldCheck, SlidersHorizontal, X} from 'lucide-react';
import type {LegalTrustBundle} from '../i18n/legalContent';

export interface ConsentState {
  version: 1;
  tcfV22: true;
  essential: true;
  advertising: boolean;
  updatedAt: string;
}

export const CONSENT_STORAGE_KEY = 'cacoplaycue_consent_v1';

export function loadConsentState(): ConsentState | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ConsentState>;
    if (parsed && parsed.version === 1 && typeof parsed.advertising === 'boolean') {
      return {
        version: 1,
        tcfV22: true,
        essential: true,
        advertising: parsed.advertising,
        updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
      };
    }
  } catch {
    // Ignore storage error
  }
  return null;
}

export function saveConsentState(advertising: boolean): ConsentState {
  const next: ConsentState = {
    version: 1,
    tcfV22: true,
    essential: true,
    advertising,
    updatedAt: new Date().toISOString(),
  };
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new CustomEvent('cacoplaycue-consent-updated', {detail: next}));
    } catch {
      // Ignore storage error
    }
  }
  return next;
}

interface ConsentBannerProps {
  copy: LegalTrustBundle;
  consent: ConsentState | null;
  isModalOpen: boolean;
  onCloseModal: () => void;
  onOpenModal: () => void;
  onSaveConsent: (advertising: boolean) => void;
  onOpenPrivacy: () => void;
  onOpenCookies: () => void;
}

export const ConsentBanner: React.FC<ConsentBannerProps> = ({
  copy,
  consent,
  isModalOpen,
  onCloseModal,
  onOpenModal,
  onSaveConsent,
  onOpenPrivacy,
  onOpenCookies,
}) => {
  const [adChoice, setAdChoice] = useState<boolean>(consent?.advertising ?? false);

  const handleOpenManage = () => {
    setAdChoice(consent?.advertising ?? false);
    onOpenModal();
  };

  return (
    <>
      {/* Compact bottom consent bar shown until user saves a choice */}
      {!consent && !isModalOpen && (
        <aside
          role="region"
          aria-label={copy.consentTitle}
          className="no-print fixed inset-x-0 bottom-0 z-40 border-t border-[#E2E8F0] bg-[#FFFFFF]/98 px-4 py-3 shadow-lg backdrop-blur-xs"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="min-w-0 flex-1 text-xs leading-relaxed text-slate-600">
              <div className="font-bold text-slate-900">{copy.consentTitle}</div>
              <p className="mt-0.5 line-clamp-2 md:line-clamp-none">
                {copy.consentBody}{' '}
                <button
                  type="button"
                  onClick={onOpenPrivacy}
                  className="font-semibold text-[#1E40AF] underline"
                >
                  {copy.navPrivacy}
                </button>
                <span className="mx-1.5 text-slate-300" aria-hidden="true">
                  ·
                </span>
                <button
                  type="button"
                  onClick={onOpenCookies}
                  className="font-semibold text-[#1E40AF] underline"
                >
                  {copy.navCookies}
                </button>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleOpenManage}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 whitespace-nowrap"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                {copy.consentManage}
              </button>
              <button
                type="button"
                onClick={() => onSaveConsent(false)}
                className="rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap"
              >
                {copy.consentEssentialOnly}
              </button>
              <button
                type="button"
                onClick={() => onSaveConsent(true)}
                className="rounded-lg bg-[#1E40AF] px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-900 whitespace-nowrap"
              >
                {copy.consentAcceptAll}
              </button>
            </div>
          </div>
        </aside>
      )}

      {/* Granular GDPR / IAB TCF v2.2 Preferences Modal */}
      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="consent-modal-title"
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
        >
          <div className="w-full max-w-lg rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 shrink-0 text-[#1E40AF]" />
                <h2 id="consent-modal-title" className="text-base font-bold text-slate-900">
                  {copy.consentTitle}
                </h2>
              </div>
              <button
                type="button"
                onClick={onCloseModal}
                aria-label="Close"
                className="rounded-lg p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-slate-600">
              {copy.consentBody}
            </p>

            <div className="mt-4 space-y-3">
              {/* Essential Storage (always enabled) */}
              <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3.5">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-bold text-slate-900">
                    {copy.consentEssentialTitle}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#059669]">
                    <Check className="h-3.5 w-3.5" />
                    ON
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {copy.consentEssentialDesc}
                </p>
              </div>

              {/* Advertising / TCF v2.2 toggle */}
              <label className="block cursor-pointer rounded-lg border border-[#E2E8F0] bg-white p-3.5">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-bold text-slate-900">
                    {copy.consentAdsTitle}
                  </span>
                  <input
                    type="checkbox"
                    checked={adChoice}
                    onChange={(e) => setAdChoice(e.target.checked)}
                    className="h-4 w-4 accent-[#1E40AF]"
                  />
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {copy.consentAdsDesc}
                </p>
              </label>
            </div>

            <p className="mt-3 text-[11px] leading-relaxed text-slate-500">
              {copy.consentTcfNote}
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  onSaveConsent(false);
                  onCloseModal();
                }}
                className="rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
              >
                {copy.consentEssentialOnly}
              </button>
              <button
                type="button"
                onClick={() => {
                  onSaveConsent(adChoice);
                  onCloseModal();
                }}
                className="rounded-lg bg-[#1E40AF] px-4 py-2 text-xs font-semibold text-white hover:bg-blue-900 whitespace-nowrap"
              >
                {copy.consentSavePrefs}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
