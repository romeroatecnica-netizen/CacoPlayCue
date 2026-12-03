import React, {useState} from 'react';
import {
  ArrowLeft,
  Check,
  Cookie,
  Copy,
  ExternalLink,
  FileText,
  Mail,
  Scale,
  Shield,
  Users,
} from 'lucide-react';
import type {PageSlug} from '../config/seo';
import type {LegalTrustBundle} from '../i18n/legalContent';

interface LegalPagesProps {
  page: Exclude<PageSlug, 'home'>;
  copy: LegalTrustBundle;
  onNavigateHome: () => void;
  onNavigatePage: (page: Exclude<PageSlug, 'home'>) => void;
  onOpenConsentModal: () => void;
}

export const LegalPages: React.FC<LegalPagesProps> = ({
  page,
  copy,
  onNavigateHome,
  onNavigatePage,
  onOpenConsentModal,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(copy.contactTopicOptions[0]);
  const [message, setMessage] = useState('');
  const [formFeedback, setFormFeedback] = useState<string | null>(null);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `[CacoPlayCue] ${topic} — ${name || 'User'}`;
    const body = [
      `Name: ${name || '-'}`,
      `Email: ${email || '-'}`,
      `Topic: ${topic}`,
      '',
      message,
    ].join('\n');

    const mailtoUrl = `mailto:contacto@bastelar.com?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
    setFormFeedback(copy.contactFormReadyNotice);
  };

  const handleCopyContactMessage = async () => {
    const text = `To: contacto@bastelar.com\nSubject: [CacoPlayCue] ${topic}\nFrom: ${name} <${email}>\n\n${message}`;
    try {
      await navigator.clipboard.writeText(text);
      setFormFeedback(copy.contactFormCopiedNotice);
    } catch {
      setFormFeedback(copy.contactFormReadyNotice);
    }
  };

  const tabItems: Array<{slug: Exclude<PageSlug, 'home'>; label: string}> = [
    {slug: 'about', label: copy.navAbout},
    {slug: 'privacy', label: copy.navPrivacy},
    {slug: 'cookies', label: copy.navCookies},
    {slug: 'legal', label: copy.navLegal},
    {slug: 'contact', label: copy.navContact},
  ];

  return (
    <div className="mx-auto max-w-4xl py-2">
      {/* Top Breadcrumb & Subpage Switcher */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onNavigateHome}
          className="inline-flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-[#1E40AF] hover:text-[#1E40AF] whitespace-nowrap"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {copy.backToGame}
        </button>

        <nav
          aria-label="Legal & Trust Pages"
          className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1"
        >
          {tabItems.map((item) => (
            <button
              key={item.slug}
              type="button"
              onClick={() => onNavigatePage(item.slug)}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                page === item.slug
                  ? 'bg-white text-[#1E40AF] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      {/* ABOUT US (?page=about) */}
      {page === 'about' && (
        <article className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 md:p-8">
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-[#1E40AF]">
            <Users className="h-4 w-4" />
            <span>Bastelar · bastelar.com</span>
          </div>
          <h1 className="font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
            {copy.aboutTitle}
          </h1>
          <p className="mt-1 text-xs text-slate-500">{copy.lastUpdatedLabel}</p>

          <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-700">
            {copy.aboutParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <section className="mt-8 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-5">
            <h2 className="text-base font-bold text-slate-900">{copy.aboutPillarsTitle}</h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              {copy.aboutPillars.map((pillar, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                  <span>{pillar}</span>
                </li>
              ))}
            </ul>
          </section>
        </article>
      )}

      {/* PRIVACY POLICY (?page=privacy) */}
      {page === 'privacy' && (
        <article className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 md:p-8">
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-[#1E40AF]">
            <Shield className="h-4 w-4" />
            <span>GDPR · IAB TCF v2.2</span>
          </div>
          <h1 className="font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
            {copy.privacyTitle}
          </h1>
          <p className="mt-1 text-xs text-slate-500">{copy.lastUpdatedLabel}</p>

          <p className="mt-5 text-sm leading-relaxed text-slate-700">{copy.privacyIntro}</p>

          <section className="mt-6 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-5">
            <h2 className="text-base font-bold text-slate-900">{copy.privacyAdSenseHeading}</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              {copy.privacyAdSenseBody}
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a
                  href="https://adssettings.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#1E40AF] underline"
                >
                  {copy.privacyGoogleSettingsLabel}
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.aboutads.info/choices/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#1E40AF] underline"
                >
                  {copy.privacyAboutAdsLabel}
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                </a>
              </li>
            </ul>
          </section>

          <section className="mt-6">
            <h2 className="text-base font-bold text-slate-900">{copy.privacyLocalHeading}</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              {copy.privacyLocalBody}
            </p>
          </section>

          <section className="mt-6">
            <h2 className="text-base font-bold text-slate-900">{copy.privacyRightsHeading}</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              {copy.privacyRightsBody}
            </p>
          </section>
        </article>
      )}

      {/* COOKIE POLICY (?page=cookies) */}
      {page === 'cookies' && (
        <article className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 md:p-8">
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-[#1E40AF]">
            <Cookie className="h-4 w-4" />
            <span>IAB TCF v2.2 · localStorage</span>
          </div>
          <h1 className="font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
            {copy.cookiesTitle}
          </h1>
          <p className="mt-1 text-xs text-slate-500">{copy.lastUpdatedLabel}</p>

          <p className="mt-5 text-sm leading-relaxed text-slate-700">{copy.cookiesIntro}</p>

          <div className="mt-6 overflow-x-auto rounded-lg border border-[#E2E8F0]">
            <table className="w-full border-collapse text-start text-xs">
              <thead className="bg-[#F8FAFC] text-slate-700">
                <tr className="border-b border-[#E2E8F0]">
                  <th className="px-4 py-3 text-start font-bold">{copy.cookiesTableColName}</th>
                  <th className="px-4 py-3 text-start font-bold">
                    {copy.cookiesTableColPurpose}
                  </th>
                  <th className="px-4 py-3 text-start font-bold">{copy.cookiesTableColType}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {copy.cookiesTableRows.map((row, idx) => (
                  <tr key={idx} className="bg-white">
                    <td className="px-4 py-3 font-mono-tabular font-semibold text-slate-900">
                      {row.name}
                    </td>
                    <td className="px-4 py-3 leading-relaxed text-slate-600">{row.purpose}</td>
                    <td className="px-4 py-3 font-semibold text-[#1E40AF] whitespace-nowrap">
                      {row.type}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6">
            <button
              type="button"
              onClick={onOpenConsentModal}
              className="rounded-lg bg-[#1E40AF] px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-900 whitespace-nowrap"
            >
              {copy.cookiesManageButton}
            </button>
          </div>
        </article>
      )}

      {/* LEGAL NOTICE (?page=legal) */}
      {page === 'legal' && (
        <article className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 md:p-8">
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-[#1E40AF]">
            <Scale className="h-4 w-4" />
            <span>LSSI-CE · EU</span>
          </div>
          <h1 className="font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
            {copy.legalTitle}
          </h1>
          <p className="mt-1 text-xs text-slate-500">{copy.lastUpdatedLabel}</p>

          <section className="mt-6 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-5">
            <h2 className="text-base font-bold text-slate-900">{copy.legalOwnerHeading}</h2>
            <dl className="mt-3 divide-y divide-[#E2E8F0] text-sm">
              {copy.legalOwnerItems.map((item, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-3 sm:gap-4"
                >
                  <dt className="font-semibold text-slate-700">{item.label}</dt>
                  <dd className="text-slate-800 sm:col-span-2">{item.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="mt-6">
            <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
              <FileText className="h-4 w-4 text-[#1E40AF]" />
              {copy.legalTermsHeading}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">{copy.legalTermsBody}</p>
          </section>
        </article>
      )}

      {/* CONTACT PAGE (?page=contact) */}
      {page === 'contact' && (
        <article className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 md:p-8">
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-[#1E40AF]">
            <Mail className="h-4 w-4" />
            <span>contacto@bastelar.com</span>
          </div>
          <h1 className="font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
            {copy.contactTitle}
          </h1>
          <p className="mt-1 text-xs text-slate-500">{copy.lastUpdatedLabel}</p>

          <p className="mt-4 text-sm leading-relaxed text-slate-700">{copy.contactIntro}</p>

          <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-12">
            <div className="space-y-4 md:col-span-5">
              <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                <div className="text-xs font-semibold text-slate-500">
                  {copy.contactDirectEmailLabel}
                </div>
                <a
                  href="mailto:contacto@bastelar.com"
                  className="mt-1 inline-flex items-center gap-1.5 text-sm font-bold text-[#1E40AF] underline"
                >
                  <Mail className="h-4 w-4 shrink-0" />
                  contacto@bastelar.com
                </a>
              </div>

              <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                <h2 className="text-xs font-bold text-slate-900">{copy.contactReasonsTitle}</h2>
                <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-slate-600">
                  {copy.contactReasons.map((reason, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#059669]" />
                      <span>{reason}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <form
              onSubmit={handleContactSubmit}
              className="space-y-3 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-5 md:col-span-7"
            >
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1 block text-xs font-semibold text-slate-700"
                  >
                    {copy.contactFormName}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-xs text-slate-900 focus:border-[#1E40AF] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1 block text-xs font-semibold text-slate-700"
                  >
                    {copy.contactFormEmail}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-xs text-slate-900 focus:border-[#1E40AF] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-topic"
                  className="mb-1 block text-xs font-semibold text-slate-700"
                >
                  {copy.contactFormTopic}
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-xs text-slate-900 focus:border-[#1E40AF] focus:outline-none"
                >
                  {copy.contactTopicOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1 block text-xs font-semibold text-slate-700"
                >
                  {copy.contactFormMessage}
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full rounded-lg border border-[#E2E8F0] bg-white p-3 text-xs text-slate-900 focus:border-[#1E40AF] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#1E40AF] px-4 py-2 text-xs font-semibold text-white hover:bg-blue-900 whitespace-nowrap"
                >
                  <Mail className="h-3.5 w-3.5" />
                  {copy.contactFormSubmit}
                </button>
                <button
                  type="button"
                  onClick={handleCopyContactMessage}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                >
                  <Copy className="h-3.5 w-3.5" />
                  {copy.contactFormCopy}
                </button>
              </div>

              {formFeedback && (
                <p className="text-xs font-semibold text-[#059669]">{formFeedback}</p>
              )}
            </form>
          </div>
        </article>
      )}
    </div>
  );
};
