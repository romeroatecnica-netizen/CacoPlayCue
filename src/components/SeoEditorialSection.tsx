import React from 'react';
import {ExternalLink, HelpCircle, Info} from 'lucide-react';
import type {LegalTrustBundle} from '../i18n/legalContent';
import type {UiDictionary} from '../i18n/translations';

interface SeoEditorialSectionProps {
  t: UiDictionary;
  legal: LegalTrustBundle;
}

export const SeoEditorialSection: React.FC<SeoEditorialSectionProps> = ({t, legal}) => {
  return (
    <div className="no-print mt-8 space-y-8">
      {/* Editorial How-To & Strategy Guide */}
      <section
        id="how-to-play"
        className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 md:p-8"
      >
        <h2
          className="text-xl font-bold text-slate-900 md:text-2xl"
          style={{textWrap: 'balance'}}
        >
          {t.editorialTitle}
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {t.editorialSections.map((block, index) => (
            <article
              key={index}
              className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-5"
            >
              <h3 className="text-base font-bold text-slate-900">{block.heading}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {block.body}
              </p>
            </article>
          ))}
        </div>

        {/* Practical Step-by-Step Case Walkthrough */}
        <div className="mt-8 border-t border-[#E2E8F0] pt-6">
          <h2 className="text-lg font-bold text-slate-900 md:text-xl">
            {legal.walkthroughTitle}
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
            {legal.walkthroughLead}
          </p>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
            {legal.walkthroughSteps.map((step, idx) => (
              <article
                key={idx}
                className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4"
              >
                <h3 className="text-sm font-bold text-slate-900">{step.heading}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {step.body}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Discreet, single-line contextual offline tabletop reference */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-xs text-slate-600">
          <div>
            <span className="font-semibold text-slate-800">
              {legal.discreteGearHeading}:
            </span>{' '}
            <span>{legal.discreteGearNote}</span>
          </div>
          <a
            href={legal.discreteGearHref}
            target="_blank"
            rel="sponsored nofollow noopener"
            className="inline-flex items-center gap-1 font-semibold text-[#1E40AF] hover:underline whitespace-nowrap shrink-0"
          >
            {legal.discreteGearLinkLabel}
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Transparent Client-Side Notice */}
        <div className="mt-4 flex items-start gap-3 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-xs leading-relaxed text-slate-600">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#1E40AF]" />
          <p>{t.transparentNotice}</p>
        </div>
      </section>

      {/* Fully Visible FAQ in Initial DOM */}
      <section
        id="faq"
        className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 md:p-8"
      >
        <h2 className="text-xl font-bold text-slate-900">{t.faqTitle}</h2>
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {t.seo.faqs.map((item, idx) => (
            <article
              key={idx}
              className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-5"
            >
              <h3 className="flex items-start gap-2 text-sm font-bold text-slate-900">
                <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#1E40AF]" />
                <span>{item.q}</span>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.a}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
