export const CANONICAL_ORIGIN = 'https://cacoplaycue.bastelar.com';

export const SUPPORTED_LANGS = [
  'en',
  'es',
  'fr',
  'de',
  'pt',
  'ar',
  'hi',
  'ru',
  'zh',
  'ja',
] as const;

export type LangCode = (typeof SUPPORTED_LANGS)[number];

export const LEGAL_PAGES = ['about', 'privacy', 'cookies', 'legal', 'contact'] as const;
export type PageSlug = 'home' | (typeof LEGAL_PAGES)[number];

export interface LanguageOption {
  code: LangCode;
  nativeName: string;
  englishName: string;
  dir: 'ltr' | 'rtl';
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  {code: 'en', nativeName: 'English', englishName: 'English', dir: 'ltr'},
  {code: 'es', nativeName: 'Español', englishName: 'Spanish', dir: 'ltr'},
  {code: 'fr', nativeName: 'Français', englishName: 'French', dir: 'ltr'},
  {code: 'de', nativeName: 'Deutsch', englishName: 'German', dir: 'ltr'},
  {code: 'pt', nativeName: 'Português', englishName: 'Portuguese', dir: 'ltr'},
  {code: 'ar', nativeName: 'العربية', englishName: 'Arabic', dir: 'rtl'},
  {code: 'hi', nativeName: 'हिन्दी', englishName: 'Hindi', dir: 'ltr'},
  {code: 'ru', nativeName: 'Русский', englishName: 'Russian', dir: 'ltr'},
  {code: 'zh', nativeName: '中文', englishName: 'Chinese', dir: 'ltr'},
  {code: 'ja', nativeName: '日本語', englishName: 'Japanese', dir: 'ltr'},
];

export function isSupportedLang(value: string | null | undefined): value is LangCode {
  if (!value) return false;
  return (SUPPORTED_LANGS as readonly string[]).includes(value);
}

export function isLegalPage(value: string | null | undefined): value is Exclude<PageSlug, 'home'> {
  if (!value) return false;
  return (LEGAL_PAGES as readonly string[]).includes(value);
}

export function getCanonicalUrl(lang: LangCode, page: PageSlug = 'home'): string {
  const params = new URLSearchParams();
  if (lang !== 'en') {
    params.set('lang', lang);
  }
  if (page !== 'home') {
    params.set('page', page);
  }
  const query = params.toString();
  return query ? `${CANONICAL_ORIGIN}/?${query}` : `${CANONICAL_ORIGIN}/`;
}

export function detectInitialLang(): LangCode {
  if (typeof window === 'undefined') return 'en';

  try {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get('lang')?.toLowerCase().split('-')[0];
    if (isSupportedLang(urlLang)) {
      return urlLang;
    }

    const stored = window.localStorage.getItem('cacoplaycue_lang');
    if (isSupportedLang(stored)) {
      return stored;
    }

    const navLangs = navigator.languages?.length ? navigator.languages : [navigator.language];
    for (const raw of navLangs) {
      const code = raw?.toLowerCase().split('-')[0];
      if (isSupportedLang(code)) {
        return code;
      }
    }
  } catch {
    // Ignore storage/navigator errors
  }

  return 'en';
}

export function detectInitialPage(): PageSlug {
  if (typeof window === 'undefined') return 'home';
  try {
    const params = new URLSearchParams(window.location.search);
    const rawPage = params.get('page')?.toLowerCase();
    if (isLegalPage(rawPage)) {
      return rawPage;
    }
  } catch {
    // Ignore URL errors
  }
  return 'home';
}

export interface SeoFaqItem {
  q: string;
  a: string;
}

export interface SeoHowToStep {
  name: string;
  text: string;
}

export interface SeoBundle {
  title: string;
  description: string;
  howToName: string;
  howToSteps: SeoHowToStep[];
  faqs: SeoFaqItem[];
}

function upsertMeta(attrName: 'name' | 'property', attrValue: string, content: string): void {
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string, hreflang?: string): void {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.head.querySelector(selector) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (hreflang) {
      el.setAttribute('hreflang', hreflang);
    }
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function syncDocumentSeo(
  lang: LangCode,
  seo: SeoBundle,
  page: PageSlug = 'home',
  pageTitleOverride?: string,
  pageDescriptionOverride?: string,
): void {
  if (typeof document === 'undefined') return;

  const option = LANGUAGE_OPTIONS.find((item) => item.code === lang) ?? LANGUAGE_OPTIONS[0];
  document.documentElement.lang = lang;
  document.documentElement.dir = option.dir;

  const canonicalUrl = getCanonicalUrl(lang, page);
  const title = pageTitleOverride ? `${pageTitleOverride} — CacoPlayCue` : seo.title;
  const description = pageDescriptionOverride ?? seo.description;

  document.title = title;
  upsertMeta('name', 'description', description);
  upsertMeta('property', 'og:url', canonicalUrl);
  upsertMeta('property', 'og:title', title);
  upsertMeta('property', 'og:description', description);
  upsertMeta('name', 'twitter:title', title);
  upsertMeta('name', 'twitter:description', description);

  upsertLink('canonical', canonicalUrl);
  for (const code of SUPPORTED_LANGS) {
    upsertLink('alternate', getCanonicalUrl(code, page), code);
  }
  upsertLink('alternate', getCanonicalUrl('en', page), 'x-default');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: 'CacoPlayCue',
        url: canonicalUrl,
        inLanguage: lang,
        applicationCategory: 'GameApplication',
        operatingSystem: 'All',
        browserRequirements: 'Requires JavaScript',
        description: seo.description,
        publisher: {
          '@type': 'Organization',
          name: 'Bastelar',
          url: 'https://bastelar.com',
          email: 'contacto@bastelar.com',
        },
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      },
      {
        '@type': 'HowTo',
        name: seo.howToName,
        inLanguage: lang,
        step: seo.howToSteps.map((step, index) => ({
          '@type': 'HowToStep',
          position: index + 1,
          name: step.name,
          text: step.text,
        })),
      },
      {
        '@type': 'FAQPage',
        inLanguage: lang,
        mainEntity: seo.faqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
    ],
  };

  const scriptId = 'cacoplaycue-jsonld';
  let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
  if (!scriptEl) {
    scriptEl = document.createElement('script');
    scriptEl.id = scriptId;
    scriptEl.type = 'application/ld+json';
    document.head.appendChild(scriptEl);
  }
  scriptEl.textContent = JSON.stringify(jsonLd);
}
