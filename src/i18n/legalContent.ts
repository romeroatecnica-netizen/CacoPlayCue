import type {LangCode} from '../config/seo';

export interface LegalTrustBundle {
  backToGame: string;
  lastUpdatedLabel: string;
  navAbout: string;
  navPrivacy: string;
  navCookies: string;
  navLegal: string;
  navContact: string;
  navCookieSettings: string;

  // GDPR / IAB TCF v2.2 Consent Banner
  consentTitle: string;
  consentBody: string;
  consentAcceptAll: string;
  consentEssentialOnly: string;
  consentManage: string;
  consentSavePrefs: string;
  consentEssentialTitle: string;
  consentEssentialDesc: string;
  consentAdsTitle: string;
  consentAdsDesc: string;
  consentTcfNote: string;

  // About Page (?page=about)
  aboutTitle: string;
  aboutMetaDesc: string;
  aboutParagraphs: [string, string, string];
  aboutPillarsTitle: string;
  aboutPillars: [string, string, string];

  // Privacy Policy (?page=privacy)
  privacyTitle: string;
  privacyMetaDesc: string;
  privacyIntro: string;
  privacyAdSenseHeading: string;
  privacyAdSenseBody: string;
  privacyGoogleSettingsLabel: string;
  privacyAboutAdsLabel: string;
  privacyLocalHeading: string;
  privacyLocalBody: string;
  privacyRightsHeading: string;
  privacyRightsBody: string;

  // Cookie Policy (?page=cookies)
  cookiesTitle: string;
  cookiesMetaDesc: string;
  cookiesIntro: string;
  cookiesTableColName: string;
  cookiesTableColPurpose: string;
  cookiesTableColType: string;
  cookiesTableRows: Array<{name: string; purpose: string; type: string}>;
  cookiesManageButton: string;

  // Legal Notice (?page=legal)
  legalTitle: string;
  legalMetaDesc: string;
  legalOwnerHeading: string;
  legalOwnerItems: Array<{label: string; value: string}>;
  legalTermsHeading: string;
  legalTermsBody: string;

  // Contact Page (?page=contact)
  contactTitle: string;
  contactMetaDesc: string;
  contactIntro: string;
  contactReasonsTitle: string;
  contactReasons: [string, string, string];
  contactDirectEmailLabel: string;
  contactFormName: string;
  contactFormEmail: string;
  contactFormTopic: string;
  contactTopicOptions: [string, string, string, string];
  contactFormMessage: string;
  contactFormSubmit: string;
  contactFormCopy: string;
  contactFormReadyNotice: string;
  contactFormCopiedNotice: string;

  // Expanded Practical Walkthrough on Home Page (Avoids thin-content rejection)
  walkthroughTitle: string;
  walkthroughLead: string;
  walkthroughSteps: Array<{heading: string; body: string}>;
  discreteGearHeading: string;
  discreteGearNote: string;
  discreteGearLinkLabel: string;
  discreteGearHref: string;
}

export const LEGAL_CONTENT: Record<LangCode, LegalTrustBundle> = {
  en: {
    backToGame: 'Back to Game',
    lastUpdatedLabel: 'Last updated: December 2026',
    navAbout: 'About Us',
    navPrivacy: 'Privacy Policy',
    navCookies: 'Cookie Policy',
    navLegal: 'Legal Notice',
    navContact: 'Contact',
    navCookieSettings: 'Cookie Settings',

    consentTitle: 'Privacy & Cookie Preferences (GDPR / IAB TCF v2.2)',
    consentBody:
      'CacoPlayCue stores your game streak, player names, and language locally in your browser. With your consent, Google AdSense and its partners may use cookies (such as the DoubleClick cookie) to serve personalized or non-personalized ads.',
    consentAcceptAll: 'Accept All',
    consentEssentialOnly: 'Essential Only',
    consentManage: 'Manage Preferences',
    consentSavePrefs: 'Save Preferences',
    consentEssentialTitle: 'Essential Local Storage (Always Active)',
    consentEssentialDesc:
      'Saves your current streak, player names, notes, language choice, and this consent decision inside your browser without sending data to a server.',
    consentAdsTitle: 'Advertising & Measurement (Google AdSense / TCF v2.2)',
    consentAdsDesc:
      'Allows Google and IAB TCF v2.2 partners to store or access cookies for ad delivery, frequency capping, and personalized measurement.',
    consentTcfNote:
      'Operates in compliance with EU/Spanish GDPR and IAB Europe Transparency & Consent Framework (TCF v2.2) standards. You can update your choice anytime from the footer.',

    aboutTitle: 'About CacoPlayCue & Bastelar',
    aboutMetaDesc:
      'Learn who builds CacoPlayCue on bastelar.com, our educational mission for offline social deduction games, and how we verify every mystery scenario.',
    aboutParagraphs: [
      'Bastelar (bastelar.com) is an independent web engineering and educational tools publisher based in Madrid, Spain (European Union). CacoPlayCue is our dedicated multiplayer social deduction platform built so friends, families, and classrooms can play structured Thief, Police, and Alibi mysteries with a single shared screen or a deterministic URL link.',
      'Our practical goal is to make classic tabletop deduction accessible without forced account sign-ups, intrusive downloads, server latency, or paid AI API keys. Every scenario uses fixed geometric SVG floorplans, timed interrogation turns, and balanced witness clues so players practice critical thinking, timeline verification, and persuasive communication.',
      'All mystery blueprints, contradiction rules, and 10-language localizations are authored, cross-checked for logical solvability, and maintained directly by the Bastelar editorial and engineering team. When a puzzle relies on a locked corridor, motion sensor timestamp, or blind spot, we verify that at least two independent witness clues allow fair deduction before publishing.',
    ],
    aboutPillarsTitle: 'Editorial & Engineering Standards',
    aboutPillars: [
      'Deterministic Client-Side Logic: Zero server databases, zero user profiling, and zero third-party AI calls.',
      'Logical Solvability Review: Every floorplan, camera blind spot, and sensor timestamp is verified before release.',
      'Transparent Privacy & EU Compliance: Built in Spain with clear GDPR/TCF controls and open contact channels.',
    ],

    privacyTitle: 'Privacy Policy',
    privacyMetaDesc:
      'Privacy Policy for CacoPlayCue (cacoplaycue.bastelar.com), including Google AdSense DoubleClick cookie disclosures, opt-out links, and GDPR rights.',
    privacyIntro:
      'This Privacy Policy describes how CacoPlayCue (operated by Bastelar at https://cacoplaycue.bastelar.com) handles local browser data and third-party advertising technologies.',
    privacyAdSenseHeading: 'Google AdSense & Third-Party Advertising Cookies',
    privacyAdSenseBody:
      'Third-party vendors, including Google, use cookies (such as the DoubleClick cookie) to serve ads based on a user’s prior visits to this website or other websites on the Internet. Google’s use of advertising cookies enables it and its partners to serve ads to users based on their visit to CacoPlayCue and/or other sites across the web. Users in the EEA, UK, and Switzerland are presented with a GDPR and IAB TCF v2.2 consent notice before personalized advertising cookies are activated.',
    privacyGoogleSettingsLabel: 'Opt out of personalized advertising via Google Ads Settings (adssettings.google.com)',
    privacyAboutAdsLabel: 'Manage third-party vendor cookies via AboutAds.info (aboutads.info/choices)',
    privacyLocalHeading: 'Local Browser Storage (Zero Backend)',
    privacyLocalBody:
      'CacoPlayCue runs 100% client-side. Your deduction streak, best score, player nicknames, scratchpad notes, and selected language are stored strictly inside your own browser via localStorage. Case challenge links encode the scenario seed in the URL query string without uploading personal data to our servers.',
    privacyRightsHeading: 'Your GDPR Data Protection Rights',
    privacyRightsBody:
      'Under EU General Data Protection Regulation (GDPR) and Spanish LOPDGDD rules, you have the right to access, rectify, erase, restrict, or object to data processing and to withdraw cookie consent at any time. Contact contacto@bastelar.com for any privacy inquiry.',

    cookiesTitle: 'Cookie Policy',
    cookiesMetaDesc:
      'Detailed Cookie Policy for CacoPlayCue explaining essential localStorage keys, Google AdSense cookies, and GDPR consent management.',
    cookiesIntro:
      'CacoPlayCue uses minimal browser storage to keep your game state working offline and, where consented, third-party cookies for Google AdSense advertising under IAB TCF v2.2.',
    cookiesTableColName: 'Identifier / Vendor',
    cookiesTableColPurpose: 'Purpose & Lifespan',
    cookiesTableColType: 'Category',
    cookiesTableRows: [
      {
        name: 'cacoplaycue_state_v1 (localStorage)',
        purpose: 'Stores your streak, solved cases count, player names, and investigator notes locally until cleared.',
        type: 'Essential',
      },
      {
        name: 'cacoplaycue_lang (localStorage)',
        purpose: 'Remembers your selected interface language (10 supported locales) and RTL layout preference.',
        type: 'Essential',
      },
      {
        name: 'cacoplaycue_consent_v1 (localStorage)',
        purpose: 'Records your GDPR / TCF v2.2 cookie consent choice and timestamp.',
        type: 'Essential',
      },
      {
        name: 'Google AdSense / DoubleClick (__gads, IDE, NID)',
        purpose: 'Used by Google and TCF v2.2 partners to measure ad delivery and show relevant or non-personalized ads.',
        type: 'Advertising (Consent)',
      },
    ],
    cookiesManageButton: 'Update Cookie Preferences',

    legalTitle: 'Legal Notice',
    legalMetaDesc:
      'Legal Notice and publisher identity for CacoPlayCue and Bastelar (bastelar.com) in accordance with EU and Spanish LSSI-CE regulations.',
    legalOwnerHeading: 'Publisher & Responsible Entity Identity',
    legalOwnerItems: [
      {label: 'Publisher / Project', value: 'Proyecto Bastelar — bastelar.com (Independent Web Engineering & Educational Games)'},
      {label: 'Location / Jurisdiction', value: 'Madrid, Spain (European Union)'},
      {label: 'Contact Email', value: 'contacto@bastelar.com'},
      {label: 'Tax / Registry ID (NIF/CIF)', value: 'Provided upon formal request by competent authorities or legitimate rights holders via contacto@bastelar.com in accordance with Art. 10 LSSI-CE.'},
      {label: 'Canonical Domain', value: 'https://cacoplaycue.bastelar.com'},
    ],
    legalTermsHeading: 'Terms of Use & Intellectual Property',
    legalTermsBody:
      'All original game mechanics, localized mystery dossiers, SVG scene diagrams, and interface code on CacoPlayCue are the property of Proyecto Bastelar. The application is offered free of charge for personal, family, and educational entertainment. Bastelar is not responsible for user-generated nicknames or external links opened from sponsored resource references.',

    contactTitle: 'Contact & Support',
    contactMetaDesc:
      'Contact the CacoPlayCue team at contacto@bastelar.com for technical support, case suggestions, translation feedback, or GDPR privacy requests.',
    contactIntro:
      'Use the form below or write directly to contacto@bastelar.com. We review all messages regarding gameplay bugs, case balance, multilingual accuracy, and privacy rights.',
    contactReasonsTitle: 'When to contact us',
    contactReasons: [
      'Technical support: report layout bugs, print formatting issues, or challenge URL decoding errors.',
      'Content & translations: suggest new mystery scenarios or improvements across our 10 supported languages.',
      'Privacy & GDPR rights: request information, consent assistance, or exercise your EU data protection rights.',
    ],
    contactDirectEmailLabel: 'Direct domain email',
    contactFormName: 'Your Name',
    contactFormEmail: 'Your Email',
    contactFormTopic: 'Topic',
    contactTopicOptions: [
      'Technical Support',
      'Case / Translation Suggestion',
      'Privacy & GDPR Rights',
      'Legal / Copyright Inquiry',
    ],
    contactFormMessage: 'Message',
    contactFormSubmit: 'Open Email Draft (mailto:)',
    contactFormCopy: 'Copy Message',
    contactFormReadyNotice: 'Your email client has been prepared to send to contacto@bastelar.com.',
    contactFormCopiedNotice: 'Message copied to clipboard — send anytime to contacto@bastelar.com.',

    walkthroughTitle: 'Practical Example: Solving Case CPC-01 Step by Step',
    walkthroughLead:
      'Understanding how public evidence pins, private witness briefings, and the SVG floorplan intersect makes every 90-second round sharper and fairer for both newcomers and experienced deduction groups.',
    walkthroughSteps: [
      {
        heading: 'Step 1: Anchor the Public Evidence on the Map',
        body: 'Before anyone speaks, read the three public clues together. In Case CPC-01 (The Midnight Gallery Heist), the Vault door sensor tripped once at 22:15, the glass doors between East Gallery and Courtyard were deadbolted from inside, and muddy prints lead from the Vault exit to the Courtyard.',
      },
      {
        heading: 'Step 2: Force Specific Room & Minute Claims',
        body: 'In a 4-player round, Player 1 (Citizen) mentions seeing someone enter the Service Corridor at 22:11, while Player 2 (Thief) claims they admired statues in the East Gallery until 22:17 and stepped straight into the Courtyard. Instead of revealing the police log immediately, ask which door they used to exit.',
      },
      {
        heading: 'Step 3: Cross-Check the Contradiction & Vote',
        body: 'Once the Thief commits to walking directly from East Gallery to the Courtyard, the Police player confirms the glass door was deadbolted all night and another Citizen notes mud prints only begin outside the Vault. With 25 seconds left on the clock, the group accuses Player 2 and extends its deduction streak.',
      },
    ],
    discreteGearHeading: 'Offline Tabletop Alternative',
    discreteGearNote:
      'Prefer physical cards when traveling without batteries? Classic hidden-role tabletop sets pair well with CacoPlayCue round timers.',
    discreteGearLinkLabel: 'Browse social deduction tabletop editions',
    discreteGearHref: 'https://www.amazon.com/s?k=social+deduction+board+game+hidden+roles',
  },

  es: {
    backToGame: 'Volver al juego',
    lastUpdatedLabel: 'Última actualización: diciembre de 2026',
    navAbout: 'Sobre nosotros',
    navPrivacy: 'Privacidad',
    navCookies: 'Cookies',
    navLegal: 'Aviso Legal',
    navContact: 'Contacto',
    navCookieSettings: 'Configurar cookies',

    consentTitle: 'Privacidad y Preferencias de Cookies (RGPD / IAB TCF v2.2)',
    consentBody:
      'CacoPlayCue guarda localmente en tu navegador tu racha, nombres de jugadores e idioma. Con tu consentimiento, Google AdSense y sus socios pueden usar cookies (como la cookie de DoubleClick) para mostrar anuncios personalizados o no personalizados.',
    consentAcceptAll: 'Aceptar todo',
    consentEssentialOnly: 'Solo esenciales',
    consentManage: 'Configurar preferencias',
    consentSavePrefs: 'Guardar preferencias',
    consentEssentialTitle: 'Almacenamiento local esencial (siempre activo)',
    consentEssentialDesc:
      'Guarda tu racha actual, nombres, notas, idioma elegido y esta decisión de consentimiento dentro de tu navegador sin enviar datos a ningún servidor.',
    consentAdsTitle: 'Publicidad y medición (Google AdSense / TCF v2.2)',
    consentAdsDesc:
      'Permite a Google y a los socios adheridos al marco IAB TCF v2.2 almacenar o acceder a cookies para mostrar anuncios, limitar frecuencia y medir campañas.',
    consentTcfNote:
      'Cumple con el RGPD de España/UE y el marco Transparency & Consent Framework (TCF v2.2) de IAB Europe. Puedes cambiar tu elección en cualquier momento desde el pie de página.',

    aboutTitle: 'Sobre nosotros — Proyecto Bastelar y CacoPlayCue',
    aboutMetaDesc:
      'Descubre quién desarrolla CacoPlayCue en bastelar.com, nuestro propósito educativo y lúdico, y cómo verificamos cada caso de deducción social.',
    aboutParagraphs: [
      'Bastelar (bastelar.com) es un proyecto independiente de ingeniería web y recursos lúdico-educativos con sede en Madrid, España (Unión Europea). CacoPlayCue nace para que grupos de amigos, familias y aulas puedan disfrutar de partidas ágiles de deducción social (Caco, Policía y Coartadas) desde una única pantalla compartida o enviando retos exactos mediante enlace URL.',
      'Nuestro propósito práctico es ofrecer una alternativa limpia, gratuita y responsable frente a aplicaciones cargadas de registros obligatorios, descargas o llamadas a APIs externas de inteligencia artificial. Al jugar, los participantes entrenan el pensamiento lógico, la verificación temporal, la escucha activa y el análisis espacial sobre esquemas arquitectónicos SVG.',
      'Cada expediente, plano SVG, pista pública y traducción en 10 idiomas es redactado, revisado y verificado por el equipo editorial y técnico de Bastelar. Antes de publicar un caso comprobamos manualmente que las horas de los sensores, los puntos ciegos y las puertas bloqueadas permitan resolver la contradicción de forma justa dentro de rondas de 60 a 120 segundos.',
    ],
    aboutPillarsTitle: 'Principios editoriales y técnicos',
    aboutPillars: [
      'Lógica 100 % determinista en cliente: sin bases de datos de usuarios, sin cuentas ni consumo de APIs de IA.',
      'Verificación de resolubilidad: cada plano SVG, sensor y coartada se prueba para garantizar deducción justa.',
      'Transparencia y cumplimiento UE/España: identidad verificable, RGPD claro y soporte directo en contacto@bastelar.com.',
    ],

    privacyTitle: 'Política de Privacidad',
    privacyMetaDesc:
      'Política de Privacidad de CacoPlayCue (cacoplaycue.bastelar.com) con cláusula específica de Google AdSense, cookie DoubleClick, enlaces de inhabilitación y derechos RGPD.',
    privacyIntro:
      'Esta Política de Privacidad explica cómo CacoPlayCue (operado por Proyecto Bastelar en https://cacoplaycue.bastelar.com) trata el almacenamiento local en tu navegador y la publicidad de terceros.',
    privacyAdSenseHeading: 'Cláusula específica de Google AdSense y cookies publicitarias',
    privacyAdSenseBody:
      'Terceros, incluido Google, utilizan cookies (como la cookie de DoubleClick) para mostrar anuncios basados en las visitas anteriores del usuario a este sitio web o a otros sitios web en Internet. El uso de cookies de publicidad permite a Google y a sus socios mostrar anuncios a los usuarios en función de su visita a CacoPlayCue y/o a otros sitios web. En el Espacio Económico Europeo (España/UE) y Reino Unido solicitamos previamente tu consentimiento conforme al RGPD y al marco IAB TCF v2.2.',
    privacyGoogleSettingsLabel: 'Inhabilitar la publicidad personalizada en Configuración de anuncios de Google (adssettings.google.com)',
    privacyAboutAdsLabel: 'Gestionar cookies de terceros en AboutAds.info (aboutads.info/choices)',
    privacyLocalHeading: 'Almacenamiento local en navegador (sin servidor)',
    privacyLocalBody:
      'CacoPlayCue se ejecuta íntegramente en tu navegador. Tu racha deductiva, mejor marca, nombres de jugadores, notas de investigación e idioma preferido se guardan exclusivamente en tu dispositivo mediante localStorage. Los enlaces de reto por WhatsApp codifican la semilla de la partida en la URL sin transmitir datos personales a servidores propios.',
    privacyRightsHeading: 'Derechos de protección de datos (RGPD y LOPDGDD)',
    privacyRightsBody:
      'Puedes ejercer en cualquier momento tus derechos de acceso, rectificación, supresión, limitación, oposición y retirada del consentimiento escribiendo a contacto@bastelar.com o ajustando tus preferencias desde el botón Configurar cookies del pie de página.',

    cookiesTitle: 'Política de Cookies',
    cookiesMetaDesc:
      'Política de Cookies detallada de CacoPlayCue (bastelar.com): almacenamiento esencial localStorage, cookies de Google AdSense y gestión de consentimiento RGPD / TCF v2.2.',
    cookiesIntro:
      'En CacoPlayCue utilizamos almacenamiento local técnico imprescindible para recordar tus partidas y, únicamente si lo autorizas, cookies publicitarias de Google AdSense bajo el estándar IAB TCF v2.2.',
    cookiesTableColName: 'Identificador / Proveedor',
    cookiesTableColPurpose: 'Finalidad y duración',
    cookiesTableColType: 'Categoría',
    cookiesTableRows: [
      {
        name: 'cacoplaycue_state_v1 (localStorage)',
        purpose: 'Guarda racha actual, casos resueltos, nombres de jugadores y notas en tu navegador hasta que los borres.',
        type: 'Esencial',
      },
      {
        name: 'cacoplaycue_lang (localStorage)',
        purpose: 'Recuerda el idioma seleccionado entre los 10 disponibles y la dirección de lectura.',
        type: 'Esencial',
      },
      {
        name: 'cacoplaycue_consent_v1 (localStorage)',
        purpose: 'Registra tu elección de consentimiento RGPD / TCF v2.2 y su fecha.',
        type: 'Esencial',
      },
      {
        name: 'Google AdSense / DoubleClick (__gads, IDE, NID)',
        purpose: 'Utilizadas por Google y socios TCF v2.2 para mostrar anuncios personalizados o no personalizados y medir impresiones.',
        type: 'Publicidad (con consentimiento)',
      },
    ],
    cookiesManageButton: 'Modificar preferencias de cookies',

    legalTitle: 'Aviso Legal',
    legalMetaDesc:
      'Aviso Legal e identidad del responsable de CacoPlayCue y bastelar.com conforme a la LSSI-CE (España / Unión Europea).',
    legalOwnerHeading: 'Identidad del titular y responsable del sitio',
    legalOwnerItems: [
      {label: 'Titular / Responsable', value: 'Proyecto Bastelar — bastelar.com (Desarrollo web independiente de juegos de lógica y herramientas educativas)'},
      {label: 'Domicilio / Ciudad', value: 'Madrid, España (Unión Europea)'},
      {label: 'Correo electrónico de contacto', value: 'contacto@bastelar.com'},
      {label: 'NIF / CIF', value: 'Datos identificativos fiscales completos facilitados ante solicitud formal de autoridades competentes o titulares legítimos en contacto@bastelar.com conforme al art. 10 de la LSSI-CE.'},
      {label: 'Dominio canónico', value: 'https://cacoplaycue.bastelar.com'},
    ],
    legalTermsHeading: 'Condiciones de uso y propiedad intelectual',
    legalTermsBody:
      'El código fuente de la interfaz, los casos redactados, las traducciones y los diagramas SVG pertenecen a Proyecto Bastelar. El acceso a CacoPlayCue es gratuito para uso personal, recreativo o docente. No nos responsabilizamos de los alias introducidos localmente por los jugadores ni de contenidos externos enlazados.',

    contactTitle: 'Contacto y Soporte',
    contactMetaDesc:
      'Contacta con el equipo de CacoPlayCue (bastelar.com) mediante formulario o en contacto@bastelar.com para soporte, sugerencias o derechos RGPD.',
    contactIntro:
      'Puedes escribirnos directamente a contacto@bastelar.com o preparar tu consulta con el formulario inferior. Respondemos solicitudes técnicas, sugerencias de nuevos casos y peticiones de privacidad.',
    contactReasonsTitle: '¿Para qué puedes escribirnos?',
    contactReasons: [
      'Soporte técnico: errores visuales, problemas al imprimir actas o carga de enlaces de reto.',
      'Sugerencias de casos e idiomas: propuestas de nuevos escenarios o mejoras en cualquiera de los 10 idiomas.',
      'Derechos de privacidad (RGPD): consultas sobre cookies, consentimiento TCF v2.2 o ejercicio de derechos legales.',
    ],
    contactDirectEmailLabel: 'Correo directo del dominio',
    contactFormName: 'Nombre',
    contactFormEmail: 'Tu correo electrónico',
    contactFormTopic: 'Motivo de la consulta',
    contactTopicOptions: [
      'Soporte técnico',
      'Sugerencia de caso o traducción',
      'Derechos de privacidad / RGPD',
      'Aviso legal o propiedad intelectual',
    ],
    contactFormMessage: 'Mensaje',
    contactFormSubmit: 'Abrir correo listo (mailto:)',
    contactFormCopy: 'Copiar texto',
    contactFormReadyNotice: 'Se ha preparado tu mensaje hacia contacto@bastelar.com.',
    contactFormCopiedNotice: 'Consulta copiada al portapapeles para enviar a contacto@bastelar.com.',

    walkthroughTitle: 'Ejemplo práctico: cómo resolver el Caso CPC-01 paso a paso',
    walkthroughLead:
      'Combinar los indicios públicos del expediente con las horas de los sensores del plano SVG permite pillar al Caco antes de que el cronómetro llegue a cero.',
    walkthroughSteps: [
      {
        heading: 'Paso 1: Fija los hechos públicos en el croquis',
        body: 'En el caso CPC-01 (El Robo de la Galería Nocturna), todo el grupo conoce tres hechos: el sensor de la Cámara Vitrina saltó a las 22:15, la puerta entre Galería Este y Patio tenía cerrojo interior y hay huellas de barro desde la Cámara hasta el Patio.',
      },
      {
        heading: 'Paso 2: Pregunta por rutas concretas sin revelar tu carta',
        body: 'Un Ciudadano que vio entrar a alguien al Pasillo de Servicio a las 22:11 pregunta al sospechoso por dónde salió exactamente al Patio. Si el Caco afirma haber estado en la Galería Este hasta las 22:17 y haber salido directo al Patio desde allí, acaba de quedar atrapado en el esquema.',
      },
      {
        heading: 'Paso 3: Contrasta la contradicción y emite la acusación',
        body: 'El Policía confirma entonces el dato clave: la puerta Galería Este–Patio estuvo cerrada por dentro toda la noche, por lo que cruzar al Patio tras las 22:15 obligaba a atravesar la Cámara Vitrina. El grupo acusa al Caco con segundos de margen y suma puntos a su racha deductiva.',
      },
    ],
    discreteGearHeading: 'Alternativa física sin pantallas',
    discreteGearNote:
      'Para viajes o reuniones sin dispositivos, los juegos de mesa clásicos de roles ocultos complementan bien las rondas de CacoPlayCue.',
    discreteGearLinkLabel: 'Ver ediciones físicas de deducción social',
    discreteGearHref: 'https://www.amazon.es/s?k=juego+de+mesa+roles+ocultos+deduccion+social',
  },

  fr: {
    backToGame: 'Retour au jeu',
    lastUpdatedLabel: 'Dernière mise à jour : décembre 2026',
    navAbout: 'À propos',
    navPrivacy: 'Confidentialité',
    navCookies: 'Cookies',
    navLegal: 'Mentions légales',
    navContact: 'Contact',
    navCookieSettings: 'Paramètres des cookies',

    consentTitle: 'Préférences de confidentialité et cookies (RGPD / IAB TCF v2.2)',
    consentBody:
      'CacoPlayCue enregistre localement votre série, les noms des joueurs et la langue dans votre navigateur. Avec votre accord, Google AdSense et ses partenaires peuvent utiliser des cookies (comme DoubleClick) pour afficher des annonces.',
    consentAcceptAll: 'Tout accepter',
    consentEssentialOnly: 'Essentiels uniquement',
    consentManage: 'Gérer les préférences',
    consentSavePrefs: 'Enregistrer',
    consentEssentialTitle: 'Stockage local essentiel (toujours actif)',
    consentEssentialDesc:
      'Sauvegarde votre série, vos notes et votre choix de langue localement sans serveur.',
    consentAdsTitle: 'Publicité et mesure (Google AdSense / TCF v2.2)',
    consentAdsDesc:
      'Autorise Google et les partenaires TCF v2.2 à diffuser des annonces personnalisées ou non personnalisées.',
    consentTcfNote:
      'Conforme au RGPD européen et au cadre IAB TCF v2.2. Modifiable à tout moment via le pied de page.',

    aboutTitle: 'À propos de CacoPlayCue & Bastelar',
    aboutMetaDesc:
      'Découvrez l’équipe derrière CacoPlayCue sur bastelar.com, notre mission éducative et la vérification de nos scénarios.',
    aboutParagraphs: [
      'Bastelar (bastelar.com) est un éditeur indépendant d’outils web éducatifs et de jeux de logique basé à Madrid, Espagne (Union européenne). CacoPlayCue permet aux amis, familles et classes de jouer à des enquêtes de déduction sociale sans inscription ni serveur.',
      'Notre objectif est d’offrir des parties rapides de Voleur, Police et Alibis sur un écran partagé ou par lien URL déterministe, afin d’exercer la logique temporelle et l’esprit critique sans appel à une API d’IA payante.',
      'Chaque scénario, plan SVG et traduction en 10 langues est rédigé et vérifié par l’équipe Bastelar pour garantir une déduction juste dans le temps imparti.',
    ],
    aboutPillarsTitle: 'Nos engagements qualité',
    aboutPillars: [
      '100 % côté client et déterministe : aucune base de données ni compte requis.',
      'Équilibre vérifié : chaque indice et angle mort est testé avant publication.',
      'Conformité européenne : transparence RGPD et contact direct sur contacto@bastelar.com.',
    ],

    privacyTitle: 'Politique de Confidentialité',
    privacyMetaDesc:
      'Politique de confidentialité de CacoPlayCue incluant les mentions Google AdSense (cookie DoubleClick) et les liens de désactivation.',
    privacyIntro:
      'Cette politique explique comment CacoPlayCue (bastelar.com) gère les données locales et la publicité tierce.',
    privacyAdSenseHeading: 'Google AdSense et cookies publicitaires tiers',
    privacyAdSenseBody:
      'Des fournisseurs tiers, dont Google, utilisent des cookies (tels que le cookie DoubleClick) pour diffuser des annonces en fonction des visites antérieures de l’utilisateur sur ce site ou sur d’autres sites Web. Vous pouvez désactiver la publicité personnalisée à tout moment via les liens officiels ci-dessous.',
    privacyGoogleSettingsLabel: 'Désactiver la publicité personnalisée sur Google Ads Settings (adssettings.google.com)',
    privacyAboutAdsLabel: 'Gérer les cookies tiers sur AboutAds.info (aboutads.info/choices)',
    privacyLocalHeading: 'Stockage local sans serveur',
    privacyLocalBody:
      'Vos scores, prénoms et notes restent exclusivement dans le localStorage de votre navigateur.',
    privacyRightsHeading: 'Vos droits RGPD',
    privacyRightsBody:
      'Vous disposez des droits d’accès, de rectification, d’effacement et de retrait du consentement en écrivant à contacto@bastelar.com.',

    cookiesTitle: 'Politique relative aux Cookies',
    cookiesMetaDesc: 'Détails sur le stockage local essentiel et les cookies Google AdSense sur CacoPlayCue.',
    cookiesIntro:
      'CacoPlayCue utilise un stockage local minimal et, avec votre consentement, des cookies Google AdSense conformes à TCF v2.2.',
    cookiesTableColName: 'Identifiant',
    cookiesTableColPurpose: 'Finalité',
    cookiesTableColType: 'Catégorie',
    cookiesTableRows: [
      {name: 'cacoplaycue_state_v1', purpose: 'Enregistre série, noms et notes localement.', type: 'Essentiel'},
      {name: 'cacoplaycue_lang', purpose: 'Mémorise la langue choisie.', type: 'Essentiel'},
      {name: 'cacoplaycue_consent_v1', purpose: 'Enregistre votre choix RGPD / TCF v2.2.', type: 'Essentiel'},
      {name: 'Google AdSense / DoubleClick', purpose: 'Diffusion et mesure publicitaire sous consentement.', type: 'Publicité'},
    ],
    cookiesManageButton: 'Modifier mes choix de cookies',

    legalTitle: 'Mentions Légales',
    legalMetaDesc: 'Identité de l’éditeur et mentions légales de CacoPlayCue (bastelar.com).',
    legalOwnerHeading: 'Éditeur du site',
    legalOwnerItems: [
      {label: 'Éditeur', value: 'Proyecto Bastelar — bastelar.com'},
      {label: 'Localisation', value: 'Madrid, Espagne (Union européenne)'},
      {label: 'E-mail de contact', value: 'contacto@bastelar.com'},
      {label: 'Identification fiscale', value: 'Communiquée sur demande formelle des autorités ou ayants droit via contacto@bastelar.com.'},
      {label: 'Domaine canonique', value: 'https://cacoplaycue.bastelar.com'},
    ],
    legalTermsHeading: 'Propriété intellectuelle',
    legalTermsBody:
      'Les textes, plans SVG et le code de CacoPlayCue appartiennent à Proyecto Bastelar et sont mis à disposition gratuitement pour un usage personnel et éducatif.',

    contactTitle: 'Contact et Support',
    contactMetaDesc: 'Contactez CacoPlayCue à contacto@bastelar.com pour le support, vos suggestions ou vos droits RGPD.',
    contactIntro:
      'Écrivez à contacto@bastelar.com ou utilisez le formulaire ci-dessous pour toute demande technique, suggestion d’affaire ou question RGPD.',
    contactReasonsTitle: 'Sujets traités',
    contactReasons: [
      'Support technique et affichage sur mobile ou impression.',
      'Suggestions de nouveaux scénarios ou corrections de traduction.',
      'Exercice de vos droits RGPD et gestion des cookies.',
    ],
    contactDirectEmailLabel: 'E-mail direct',
    contactFormName: 'Nom',
    contactFormEmail: 'E-mail',
    contactFormTopic: 'Sujet',
    contactTopicOptions: ['Support technique', 'Suggestion de cas', 'Droits RGPD', 'Mentions légales'],
    contactFormMessage: 'Message',
    contactFormSubmit: 'Ouvrir l’e-mail (mailto:)',
    contactFormCopy: 'Copier le message',
    contactFormReadyNotice: 'Brouillon prêt pour contacto@bastelar.com.',
    contactFormCopiedNotice: 'Message copié pour contacto@bastelar.com.',

    walkthroughTitle: 'Exemple pratique : résoudre le Cas CPC-01 étape par étape',
    walkthroughLead:
      'Croiser les indices publics avec les capteurs du plan SVG permet de confondre le Voleur avant la fin du chrono.',
    walkthroughSteps: [
      {
        heading: 'Étape 1 : Observer les preuves publiques',
        body: 'Dans CPC-01, le capteur de la Chambre Forte sonne à 22:15 et la porte Galerie Est–Cour est verrouillée de l’intérieur.',
      },
      {
        heading: 'Étape 2 : Tester l’alibi d’un suspect',
        body: 'Si le Voleur prétend être sorti directement de la Galerie Est vers la Cour à 22:17, un Citoyen peut lui demander quelle porte il a utilisée.',
      },
      {
        heading: 'Étape 3 : Valider la contradiction',
        body: 'La Police confirme la porte condamnée et les traces de boue devant la Chambre Forte : l’accusation est validée et augmente votre série.',
      },
    ],
    discreteGearHeading: 'Option jeu de société physique',
    discreteGearNote: 'Pour jouer sans écran en voyage, les coffrets de rôles secrets complètent bien CacoPlayCue.',
    discreteGearLinkLabel: 'Voir les jeux de déduction sur table',
    discreteGearHref: 'https://www.amazon.fr/s?k=jeu+de+societe+deduction+roles+caches',
  },

  de: {
    backToGame: 'Zurück zum Spiel',
    lastUpdatedLabel: 'Stand: Dezember 2026',
    navAbout: 'Über uns',
    navPrivacy: 'Datenschutz',
    navCookies: 'Cookies',
    navLegal: 'Impressum',
    navContact: 'Kontakt',
    navCookieSettings: 'Cookie-Einstellungen',

    consentTitle: 'Datenschutz & Cookie-Einstellungen (DSGVO / IAB TCF v2.2)',
    consentBody:
      'CacoPlayCue speichert Serie, Spielernamen und Sprache lokal im Browser. Mit Ihrer Einwilligung nutzen Google AdSense und Partner Cookies (z. B. das DoubleClick-Cookie) für Anzeigen.',
    consentAcceptAll: 'Alle akzeptieren',
    consentEssentialOnly: 'Nur notwendige',
    consentManage: 'Einstellungen verwalten',
    consentSavePrefs: 'Auswahl speichern',
    consentEssentialTitle: 'Notwendiger lokaler Speicher (immer aktiv)',
    consentEssentialDesc: 'Speichert Spielstand, Namen, Notizen und Sprache lokal ohne Serverübertragung.',
    consentAdsTitle: 'Werbung & Messung (Google AdSense / TCF v2.2)',
    consentAdsDesc: 'Ermöglicht Google und TCF-v2.2-Partnern die Anzeigenauslieferung.',
    consentTcfNote: 'DSGVO- und IAB-TCF-v2.2-konform. Jederzeit über die Fußzeile anpassbar.',

    aboutTitle: 'Über CacoPlayCue & Bastelar',
    aboutMetaDesc: 'Wer hinter CacoPlayCue auf bastelar.com steht, unser pädagogischer Ansatz und unsere Qualitätsprüfung.',
    aboutParagraphs: [
      'Bastelar (bastelar.com) ist ein unabhängiges Web-Projekt aus Madrid, Spanien (EU), für kostenlose Logik- und Deduktionsspiele.',
      'Unser Ziel ist eine schlanke Spieloberfläche ohne Registrierung, ohne App-Zwang und ohne KI-API-Kosten, die kritisches Denken in Gruppen fördert.',
      'Alle Fälle, SVG-Tatortpläne und 10 Übersetzungen werden von unserem Team redaktionell geprüft, sodass jede Runde fair und eindeutig lösbar bleibt.',
    ],
    aboutPillarsTitle: 'Unsere Standards',
    aboutPillars: [
      'Deterministisch im Browser ohne Server-Datenbanken.',
      'Geprüfte Logik bei Sensoren, Türen und toten Winkeln.',
      'Klare EU-DSGVO-Transparenz und direkter Kontakt über contacto@bastelar.com.',
    ],

    privacyTitle: 'Datenschutzerklärung',
    privacyMetaDesc: 'Datenschutzerklärung von CacoPlayCue inkl. Google AdSense DoubleClick-Hinweis und Opt-out-Links.',
    privacyIntro: 'Diese Datenschutzerklärung informiert über lokale Speicherung und Werbedienste auf cacoplaycue.bastelar.com.',
    privacyAdSenseHeading: 'Google AdSense & Werbe-Cookies von Drittanbietern',
    privacyAdSenseBody:
      'Drittanbieter, einschließlich Google, verwenden Cookies (z. B. das DoubleClick-Cookie), um Anzeigen auf Grundlage vorheriger Besuche eines Nutzers auf dieser Website oder anderen Websites zu schalten. Nutzer können personalisierte Werbung jederzeit deaktivieren.',
    privacyGoogleSettingsLabel: 'Personalisierte Werbung in Google Ads-Einstellungen deaktivieren (adssettings.google.com)',
    privacyAboutAdsLabel: 'Drittanbieter-Cookies über AboutAds.info verwalten (aboutads.info/choices)',
    privacyLocalHeading: 'Lokale Browser-Speicherung',
    privacyLocalBody: 'Serien, Namen und Notizen verbleiben ausschließlich im localStorage Ihres Geräts.',
    privacyRightsHeading: 'Ihre DSGVO-Rechte',
    privacyRightsBody: 'Auskunft, Berichtigung, Löschung und Widerruf der Einwilligung jederzeit unter contacto@bastelar.com.',

    cookiesTitle: 'Cookie-Richtlinie',
    cookiesMetaDesc: 'Details zu localStorage-Einträgen und Google AdSense Cookies auf CacoPlayCue.',
    cookiesIntro: 'CacoPlayCue nutzt lokalen Speicher für Spielstände sowie bei Einwilligung Google AdSense unter TCF v2.2.',
    cookiesTableColName: 'Bezeichnung',
    cookiesTableColPurpose: 'Zweck',
    cookiesTableColType: 'Kategorie',
    cookiesTableRows: [
      {name: 'cacoplaycue_state_v1', purpose: 'Speichert Serie, Namen und Notizen lokal.', type: 'Notwendig'},
      {name: 'cacoplaycue_lang', purpose: 'Speichert die gewählte Sprache.', type: 'Notwendig'},
      {name: 'cacoplaycue_consent_v1', purpose: 'Speichert Ihre DSGVO-/TCF-v2.2-Entscheidung.', type: 'Notwendig'},
      {name: 'Google AdSense / DoubleClick', purpose: 'Anzeigensteuerung und Messung nach Einwilligung.', type: 'Werbung'},
    ],
    cookiesManageButton: 'Cookie-Einstellungen ändern',

    legalTitle: 'Impressum & Rechtliche Hinweise',
    legalMetaDesc: 'Impressum und Anbieterkennzeichnung für CacoPlayCue (bastelar.com).',
    legalOwnerHeading: 'Verantwortlicher Anbieter',
    legalOwnerItems: [
      {label: 'Anbieter', value: 'Proyecto Bastelar — bastelar.com'},
      {label: 'Standort', value: 'Madrid, Spanien (Europäische Union)'},
      {label: 'Kontakt-E-Mail', value: 'contacto@bastelar.com'},
      {label: 'Steuer- / Registerdaten', value: 'Auf formelle Anfrage berechtigter Stellen über contacto@bastelar.com verfügbar.'},
      {label: 'Kanonische Domain', value: 'https://cacoplaycue.bastelar.com'},
    ],
    legalTermsHeading: 'Nutzungsbedingungen',
    legalTermsBody: 'Alle Spieltexte, SVG-Pläne und Quellcodes sind geistiges Eigentum von Proyecto Bastelar und kostenlos nutzbar.',

    contactTitle: 'Kontakt & Support',
    contactMetaDesc: 'Kontaktieren Sie das CacoPlayCue-Team unter contacto@bastelar.com.',
    contactIntro: 'Schreiben Sie an contacto@bastelar.com oder nutzen Sie das Formular für Support, Ideen oder DSGVO-Anfragen.',
    contactReasonsTitle: 'Anliegen',
    contactReasons: [
      'Technischer Support und Druckansicht.',
      'Vorschläge für neue Fälle oder Übersetzungen.',
      'Datenschutz- und DSGVO-Anfragen.',
    ],
    contactDirectEmailLabel: 'Direkte E-Mail',
    contactFormName: 'Name',
    contactFormEmail: 'E-Mail-Adresse',
    contactFormTopic: 'Thema',
    contactTopicOptions: ['Technischer Support', 'Fall- / Übersetzungsvorschlag', 'DSGVO & Datenschutz', 'Rechtliches'],
    contactFormMessage: 'Nachricht',
    contactFormSubmit: 'E-Mail öffnen (mailto:)',
    contactFormCopy: 'Text kopieren',
    contactFormReadyNotice: 'E-Mail-Entwurf an contacto@bastelar.com vorbereitet.',
    contactFormCopiedNotice: 'Nachricht für contacto@bastelar.com kopiert.',

    walkthroughTitle: 'Praxisbeispiel: Fall CPC-01 Schritt für Schritt lösen',
    walkthroughLead: 'So deckst du Widersprüche zwischen dem SVG-Plan und einem falschen Alibi in unter 90 Sekunden auf.',
    walkthroughSteps: [
      {heading: 'Schritt 1: Öffentliche Indizien prüfen', body: 'In CPC-01 löste der Tresorsensor um 22:15 aus und die Tür Ostgalerie–Innenhof war verriegelt.'},
      {heading: 'Schritt 2: Alibi abfragen', body: 'Behauptet der Dieb, direkt aus der Ostgalerie in den Hof gegangen zu sein, hakt ein Bürger nach dem Ausgang nach.'},
      {heading: 'Schritt 3: Anklagen', body: 'Die Polizei bestätigt die verriegelte Tür und die Gruppe überführt den Dieb.'},
    ],
    discreteGearHeading: 'Analoge Brettspiel-Alternative',
    discreteGearNote: 'Für Reisen ohne Bildschirm ergänzen klassische Rollen-Kartenspiele den Spieleabend.',
    discreteGearLinkLabel: 'Deduktionsspiele ansehen',
    discreteGearHref: 'https://www.amazon.de/s?k=deduktionsspiel+verdeckte+rollen',
  },

  pt: {
    backToGame: 'Voltar ao jogo',
    lastUpdatedLabel: 'Atualizado em dezembro de 2026',
    navAbout: 'Sobre nós',
    navPrivacy: 'Privacidade',
    navCookies: 'Cookies',
    navLegal: 'Aviso Legal',
    navContact: 'Contato',
    navCookieSettings: 'Preferências de cookies',

    consentTitle: 'Privacidade e Cookies (RGPD / IAB TCF v2.2)',
    consentBody:
      'O CacoPlayCue salva sua sequência, nomes e idioma localmente no navegador. Com seu consentimento, o Google AdSense e parceiros usam cookies (como DoubleClick) para exibir anúncios.',
    consentAcceptAll: 'Aceitar tudo',
    consentEssentialOnly: 'Apenas essenciais',
    consentManage: 'Gerenciar preferências',
    consentSavePrefs: 'Salvar preferências',
    consentEssentialTitle: 'Armazenamento local essencial (sempre ativo)',
    consentEssentialDesc: 'Salva placar, nomes, notas e idioma localmente sem servidor.',
    consentAdsTitle: 'Publicidade (Google AdSense / TCF v2.2)',
    consentAdsDesc: 'Permite ao Google e parceiros TCF v2.2 exibir anúncios.',
    consentTcfNote: 'Compatível com RGPD da UE e IAB TCF v2.2. Altere quando quiser no rodapé.',

    aboutTitle: 'Sobre nós — Proyecto Bastelar e CacoPlayCue',
    aboutMetaDesc: 'Conheça quem desenvolve o CacoPlayCue em bastelar.com e como validamos os casos.',
    aboutParagraphs: [
      'Bastelar (bastelar.com) é um projeto independente de engenharia web educativa sediado em Madri, Espanha (UE).',
      'O CacoPlayCue oferece deduções sociais rápidas sem cadastro, servidor ou API de IA.',
      'Todos os casos, plantas SVG e traduções em 10 idiomas são revisados manualmente para garantir lógica justa.',
    ],
    aboutPillarsTitle: 'Nossos pilares',
    aboutPillars: [
      'Execução 100% local e determinística no navegador.',
      'Casos testados com contradições claras de tempo e espaço.',
      'Transparência RGPD e contato direto em contacto@bastelar.com.',
    ],

    privacyTitle: 'Política de Privacidade',
    privacyMetaDesc: 'Política de Privacidade do CacoPlayCue com cláusula Google AdSense e cookie DoubleClick.',
    privacyIntro: 'Esta política descreve o uso de armazenamento local e anúncios de terceiros em cacoplaycue.bastelar.com.',
    privacyAdSenseHeading: 'Google AdSense e cookies de publicidade',
    privacyAdSenseBody:
      'Fornecedores terceiros, incluindo o Google, usam cookies (como o cookie DoubleClick) para veicular anúncios com base em visitas anteriores a este site ou a outros sites na Internet.',
    privacyGoogleSettingsLabel: 'Desativar anúncios personalizados em Google Ads Settings (adssettings.google.com)',
    privacyAboutAdsLabel: 'Gerenciar cookies de terceiros em AboutAds.info (aboutads.info/choices)',
    privacyLocalHeading: 'Armazenamento local',
    privacyLocalBody: 'Sequências, nomes e anotações ficam apenas no localStorage do seu navegador.',
    privacyRightsHeading: 'Direitos RGPD',
    privacyRightsBody: 'Solicite acesso, correção ou exclusão pelo e-mail contacto@bastelar.com.',

    cookiesTitle: 'Política de Cookies',
    cookiesMetaDesc: 'Detalhes sobre localStorage e cookies do Google AdSense no CacoPlayCue.',
    cookiesIntro: 'Usamos armazenamento local essencial e, mediante consentimento, cookies do Google AdSense sob TCF v2.2.',
    cookiesTableColName: 'Identificador',
    cookiesTableColPurpose: 'Finalidade',
    cookiesTableColType: 'Categoria',
    cookiesTableRows: [
      {name: 'cacoplaycue_state_v1', purpose: 'Salva placar, nomes e notas localmente.', type: 'Essencial'},
      {name: 'cacoplaycue_lang', purpose: 'Salva o idioma selecionado.', type: 'Essencial'},
      {name: 'cacoplaycue_consent_v1', purpose: 'Registra sua escolha RGPD / TCF v2.2.', type: 'Essencial'},
      {name: 'Google AdSense / DoubleClick', purpose: 'Exibição e medição de anúncios com consentimento.', type: 'Publicidade'},
    ],
    cookiesManageButton: 'Alterar preferências de cookies',

    legalTitle: 'Aviso Legal',
    legalMetaDesc: 'Identificação do responsável e termos legais de CacoPlayCue (bastelar.com).',
    legalOwnerHeading: 'Identidade do responsável',
    legalOwnerItems: [
      {label: 'Responsável', value: 'Proyecto Bastelar — bastelar.com'},
      {label: 'Localização', value: 'Madri, Espanha (União Europeia)'},
      {label: 'E-mail de contato', value: 'contacto@bastelar.com'},
      {label: 'Identificação fiscal', value: 'Disponibilizada sob solicitação formal via contacto@bastelar.com.'},
      {label: 'Domínio canônico', value: 'https://cacoplaycue.bastelar.com'},
    ],
    legalTermsHeading: 'Propriedade intelectual',
    legalTermsBody: 'Casos, diagramas SVG e código são propriedade de Proyecto Bastelar para uso gratuito.',

    contactTitle: 'Contato e Suporte',
    contactMetaDesc: 'Fale com a equipe do CacoPlayCue em contacto@bastelar.com.',
    contactIntro: 'Envie dúvidas técnicas, sugestões de casos ou solicitações RGPD para contacto@bastelar.com.',
    contactReasonsTitle: 'Motivos de contato',
    contactReasons: [
      'Suporte técnico ou impressão.',
      'Sugestões de novos casos e traduções.',
      'Direitos de privacidade RGPD.',
    ],
    contactDirectEmailLabel: 'E-mail direto',
    contactFormName: 'Nome',
    contactFormEmail: 'E-mail',
    contactFormTopic: 'Assunto',
    contactTopicOptions: ['Suporte técnico', 'Sugestão de caso', 'Privacidade / RGPD', 'Aviso legal'],
    contactFormMessage: 'Mensagem',
    contactFormSubmit: 'Abrir e-mail (mailto:)',
    contactFormCopy: 'Copiar texto',
    contactFormReadyNotice: 'Rascunho pronto para contacto@bastelar.com.',
    contactFormCopiedNotice: 'Texto copiado para contacto@bastelar.com.',

    walkthroughTitle: 'Exemplo prático: resolvendo o Caso CPC-01 passo a passo',
    walkthroughLead: 'Veja como cruzar pistas públicas e horários do mapa SVG em rodadas de 90 segundos.',
    walkthroughSteps: [
      {heading: 'Passo 1: Leia as evidências públicas', body: 'No caso CPC-01, o sensor do Cofre disparou às 22:15 e a porta Galeria–Pátio estava trancada.'},
      {heading: 'Passo 2: Pressione o álibi', body: 'Se o Ladrão disser que saiu direto da Galeria Leste para o Pátio às 22:17, pergunte por qual porta passou.'},
      {heading: 'Passo 3: Confirme a contradição', body: 'A Polícia confirma a tranca interna e o grupo acusa o Ladrão antes do fim do tempo.'},
    ],
    discreteGearHeading: 'Opção física para viagens',
    discreteGearNote: 'Jogos de cartas de papéis ocultos também funcionam muito bem com o cronômetro do site.',
    discreteGearLinkLabel: 'Ver jogos de dedução física',
    discreteGearHref: 'https://www.amazon.com/s?k=social+deduction+board+game+hidden+roles',
  },

  ar: {
    backToGame: 'العودة إلى اللعبة',
    lastUpdatedLabel: 'آخر تحديث: ديسمبر 2026',
    navAbout: 'من نحن',
    navPrivacy: 'الخصوصية',
    navCookies: 'ملفات الارتباط',
    navLegal: 'إشعار قانوني',
    navContact: 'اتصل بنا',
    navCookieSettings: 'إعدادات الكوكيز',

    consentTitle: 'تفضيلات الخصوصية وملفات الارتباط (GDPR / IAB TCF v2.2)',
    consentBody:
      'يحفظ CacoPlayCue نتائجك وأسماء اللاعبين واللغة محلياً في متصفحك. وبموافقتك قد تستخدم Google AdSense وشركاؤها ملفات تعريف الارتباط (مثل DoubleClick) لعرض الإعلانات.',
    consentAcceptAll: 'قبول الكل',
    consentEssentialOnly: 'الأساسية فقط',
    consentManage: 'إدارة التفضيلات',
    consentSavePrefs: 'حفظ التفضيلات',
    consentEssentialTitle: 'التخزين المحلي الأساسي (دائم)',
    consentEssentialDesc: 'يحفظ السلسلة والأسماء والملاحظات واللغة محلياً دون خادم.',
    consentAdsTitle: 'الإعلانات والقياس (Google AdSense / TCF v2.2)',
    consentAdsDesc: 'يسمح لـ Google وشركاء TCF v2.2 بعرض الإعلانات وفق اختيارك.',
    consentTcfNote: 'متوافق مع لائحة GDPR الأوروبية ومعيار IAB TCF v2.2.',

    aboutTitle: 'من نحن — Bastelar و CacoPlayCue',
    aboutMetaDesc: 'تعرف على فريق bastelar.com ورسالتنا التعليمية في تصميم ألعاب الاستنتاج الاجتماعي.',
    aboutParagraphs: [
      'Bastelar (bastelar.com) مشروع هندسة ويب مستقل مقره مدريد، إسبانيا (الاتحاد الأوروبي) متخصص في الأدوات التعليمية وألعاب المنطق المجانية.',
      'صُمم CacoPlayCue ليلعب الأصدقاء والعائلات جولات استنتاج اجتماعي دون تسجيل حسابات أو استهلاك واجهات ذكاء اصطناعي.',
      'تتم مراجعة جميع القضايا ومخططات SVG والترجمات العشر يدوياً لضمان عدالة الاستنتاج ووضوح الأدلة.',
    ],
    aboutPillarsTitle: 'معاييرنا',
    aboutPillars: [
      'تشغيل محلي حتمي 100% داخل المتصفح دون خوادم.',
      'مراجعة منطقية لجميع الممرات والحساسات.',
      'امتثال أوروبي كامل للخصوصية وتواصل مباشر عبر contacto@bastelar.com.',
    ],

    privacyTitle: 'سياسة الخصوصية',
    privacyMetaDesc: 'سياسة الخصوصية لـ CacoPlayCue شاملة بند Google AdSense وملف تعريف الارتباط DoubleClick.',
    privacyIntro: 'توضح هذه السياسة كيفية تعامل CacoPlayCue (bastelar.com) مع التخزين المحلي وإعلانات الأطراف الثالثة.',
    privacyAdSenseHeading: 'إعلانات Google AdSense وملفات تعريف الارتباط',
    privacyAdSenseBody:
      'يستخدم موردو الأطراف الثالثة، بمن فيهم Google، ملفات تعريف الارتباط (مثل ملف تعريف ارتباط DoubleClick) لعرض الإعلانات بناءً على زيارات المستخدم السابقة لهذا الموقع أو مواقع أخرى.',
    privacyGoogleSettingsLabel: 'إيقاف الإعلانات المخصصة عبر إعدادات إعلانات Google (adssettings.google.com)',
    privacyAboutAdsLabel: 'إدارة ملفات الأطراف الثالثة عبر AboutAds.info (aboutads.info/choices)',
    privacyLocalHeading: 'التخزين المحلي في المتصفح',
    privacyLocalBody: 'تبقى النتائج والأسماء والملاحظات في localStorage بجهازك فقط.',
    privacyRightsHeading: 'حقوق حماية البيانات (GDPR)',
    privacyRightsBody: 'يمكنك طلب الوصول أو التصحيح أو الحذف عبر contacto@bastelar.com.',

    cookiesTitle: 'سياسة ملفات الارتباط',
    cookiesMetaDesc: 'تفاصيل التخزين المحلي وملفات تعريف الارتباط في CacoPlayCue.',
    cookiesIntro: 'نستخدم تخزيناً محلياً أساسياً وعند موافقتك ملفات Google AdSense وفق TCF v2.2.',
    cookiesTableColName: 'المعرف',
    cookiesTableColPurpose: 'الغرض',
    cookiesTableColType: 'الفئة',
    cookiesTableRows: [
      {name: 'cacoplaycue_state_v1', purpose: 'حفظ السلسلة والأسماء والملاحظات محلياً.', type: 'أساسي'},
      {name: 'cacoplaycue_lang', purpose: 'تذكر اللغة المختارة.', type: 'أساسي'},
      {name: 'cacoplaycue_consent_v1', purpose: 'حفظ تفضيلات GDPR / TCF v2.2.', type: 'أساسي'},
      {name: 'Google AdSense / DoubleClick', purpose: 'عرض وقياس الإعلانات بعد الموافقة.', type: 'إعلاني'},
    ],
    cookiesManageButton: 'تحديث تفضيلات الكوكيز',

    legalTitle: 'إشعار قانوني',
    legalMetaDesc: 'هوية المسؤول والشروط القانونية لموقع CacoPlayCue (bastelar.com).',
    legalOwnerHeading: 'هوية المسؤول عن الموقع',
    legalOwnerItems: [
      {label: 'الجهة المسؤولة', value: 'Proyecto Bastelar — bastelar.com'},
      {label: 'المقر', value: 'مدريد، إسبانيا (الاتحاد الأوروبي)'},
      {label: 'البريد الإلكتروني', value: 'contacto@bastelar.com'},
      {label: 'البيانات الضريبية', value: 'تُقدَّم عند الطلب الرسمي للجهات المختصة عبر contacto@bastelar.com.'},
      {label: 'النطاق الرسمي', value: 'https://cacoplaycue.bastelar.com'},
    ],
    legalTermsHeading: 'شروط الاستخدام والملكية الفكرية',
    legalTermsBody: 'جميع النصوص والمخططات والشفرة البرمجية مملوكة لـ Proyecto Bastelar ومجانية للاستخدام الشخصي والتعليمي.',

    contactTitle: 'اتصل بنا والدعم',
    contactMetaDesc: 'تواصل مع فريق CacoPlayCue عبر contacto@bastelar.com.',
    contactIntro: 'راسلنا على contacto@bastelar.com أو استخدم النموذج أدناه للدعم أو الاقتراحات أو حقوق الخصوصية.',
    contactReasonsTitle: 'متى تراسلنا',
    contactReasons: [
      'الدعم الفني أو مشاكل الطباعة.',
      'اقتراح قضايا جديدة أو تحسين الترجمات.',
      'استفسارات الخصوصية وحقوق GDPR.',
    ],
    contactDirectEmailLabel: 'البريد المباشر',
    contactFormName: 'الاسم',
    contactFormEmail: 'البريد الإلكتروني',
    contactFormTopic: 'الموضوع',
    contactTopicOptions: ['دعم فني', 'اقتراح قضية أو ترجمة', 'حقوق الخصوصية GDPR', 'استفسار قانوني'],
    contactFormMessage: 'الرسالة',
    contactFormSubmit: 'فتح مسودة بريد (mailto:)',
    contactFormCopy: 'نسخ الرسالة',
    contactFormReadyNotice: 'تم تجهيز الرسالة لإرسالها إلى contacto@bastelar.com.',
    contactFormCopiedNotice: 'تم نسخ الرسالة لإرسالها إلى contacto@bastelar.com.',

    walkthroughTitle: 'مثال عملي: حل القضية CPC-01 خطوة بخطوة',
    walkthroughLead: 'تعرف على كيفية مطابقة الأدلة العامة مع مخطط مسرح الجريمة لاكتشاف اللص خلال 90 ثانية.',
    walkthroughSteps: [
      {heading: 'الخطوة 1: مراجعة الأدلة العامة', body: 'انطلق حساس الخزنة عند 22:15 وكان باب المعرض الشرقي للفناء مقفلاً من الداخل.'},
      {heading: 'الخطوة 2: فحص العذر', body: 'إذا ادعى اللص الخروج مباشرة من المعرض الشرقي إلى الفناء، يسأله المواطن عن الباب المستخدم.'},
      {heading: 'الخطوة 3: تأكيد التناقض', body: 'تؤكد الشرطة إغلاق الباب وتتجمع الأدلة حول الخزنة للقبض على اللص.'},
    ],
    discreteGearHeading: 'بديل ورقي للسفر',
    discreteGearNote: 'تتكامل ألعاب البطاقات السرية الكلاسيكية بسهولة مع مؤقت CacoPlayCue.',
    discreteGearLinkLabel: 'استعراض ألعاب الاستنتاج الورقية',
    discreteGearHref: 'https://www.amazon.com/s?k=social+deduction+board+game+hidden+roles',
  },

  hi: {
    backToGame: 'गेम पर लौटें',
    lastUpdatedLabel: 'अद्यतन: दिसंबर 2026',
    navAbout: 'हमारे बारे में',
    navPrivacy: 'गोपनीयता नीति',
    navCookies: 'कुकी नीति',
    navLegal: 'कानूनी सूचना',
    navContact: 'संपर्क',
    navCookieSettings: 'कुकी सेटिंग्स',

    consentTitle: 'गोपनीयता और कुकी प्राथमिकताएं (GDPR / IAB TCF v2.2)',
    consentBody:
      'CacoPlayCue आपकी स्ट्रीक, खिलाड़ी के नाम और भाषा को स्थानीय ब्राउज़र में सहेजता है। आपकी सहमति से Google AdSense और साझेदार विज्ञापन दिखाने के लिए कुकीज़ (जैसे DoubleClick) का उपयोग कर सकते हैं।',
    consentAcceptAll: 'सभी स्वीकार करें',
    consentEssentialOnly: 'केवल आवश्यक',
    consentManage: 'प्राथमिकताएं चुनें',
    consentSavePrefs: 'प्राथमिकताएं सहेजें',
    consentEssentialTitle: 'आवश्यक स्थानीय संग्रहण (हमेशा सक्रिय)',
    consentEssentialDesc: 'गेम स्कोर, नाम, नोट्स और भाषा को बिना सर्वर के सहेजता है।',
    consentAdsTitle: 'विज्ञापन और मापन (Google AdSense / TCF v2.2)',
    consentAdsDesc: 'Google और TCF v2.2 साझेदारों को विज्ञापन दिखाने की अनुमति देता है।',
    consentTcfNote: 'EU GDPR और IAB TCF v2.2 के अनुरूप। फ़ुटर से कभी भी बदलें।',

    aboutTitle: 'हमारे बारे में — Bastelar और CacoPlayCue',
    aboutMetaDesc: 'bastelar.com और CacoPlayCue के निर्माताओं, उद्देश्य और केस सत्यापन प्रक्रिया के बारे में जानें।',
    aboutParagraphs: [
      'Bastelar (bastelar.com) मैड्रिड, स्पेन (EU) स्थित एक स्वतंत्र शैक्षिक और वेब गेम परियोजना है।',
      'CacoPlayCue बिना लॉगिन, बिना सर्वर और बिना AI API शुल्क के परिवारों व दोस्तों को सोशल डिडक्शन खेलने की सुविधा देता है।',
      'हर केस, SVG नक्शा और 10-भाषा अनुवाद को निष्पक्ष तर्क के लिए मैन्युअल रूप से जांचा जाता है।',
    ],
    aboutPillarsTitle: 'हमारी गुणवत्ता नीति',
    aboutPillars: [
      '100% ब्राउज़र आधारित और तेज़ डिटरमिनिस्टिक लॉजिक।',
      'सत्यापित केस टाइमलाइन और ब्लाइंड स्पॉट।',
      'EU गोपनीयता पारदर्शिता और contacto@bastelar.com पर सीधा संपर्क।',
    ],

    privacyTitle: 'गोपनीयता नीति',
    privacyMetaDesc: 'Google AdSense DoubleClick कुकी और ऑप्ट-आउट लिंक सहित CacoPlayCue की गोपनीयता नीति।',
    privacyIntro: 'यह नीति बताती है कि cacoplaycue.bastelar.com स्थानीय डेटा और तृतीय-पक्ष विज्ञापनों का उपयोग कैसे करता है।',
    privacyAdSenseHeading: 'Google AdSense और तृतीय-पक्ष विज्ञापन कुकीज़',
    privacyAdSenseBody:
      'Google सहित तृतीय-पक्ष विक्रेता इस वेबसाइट या अन्य वेबसाइटों पर उपयोगकर्ता की पिछली विज़िट के आधार पर विज्ञापन दिखाने के लिए कुकीज़ (जैसे DoubleClick कुकी) का उपयोग करते हैं।',
    privacyGoogleSettingsLabel: 'Google Ads Settings पर वैयक्तिकृत विज्ञापन बंद करें (adssettings.google.com)',
    privacyAboutAdsLabel: 'AboutAds.info पर तृतीय-पक्ष कुकीज़ प्रबंधित करें (aboutads.info/choices)',
    privacyLocalHeading: 'स्थानीय ब्राउज़र स्टोरेज',
    privacyLocalBody: 'स्कोर, नाम और नोट्स केवल आपके ब्राउज़र के localStorage में रहते हैं।',
    privacyRightsHeading: 'GDPR अधिकार',
    privacyRightsBody: 'डेटा पहुंच, सुधार या हटाने के लिए contacto@bastelar.com पर लिखें।',

    cookiesTitle: 'कुकी नीति',
    cookiesMetaDesc: 'CacoPlayCue में आवश्यक localStorage और Google AdSense कुकीज़ का विवरण।',
    cookiesIntro: 'हम गेम सहेजने के लिए आवश्यक स्टोरेज और सहमति पर TCF v2.2 के तहत Google AdSense कुकीज़ का उपयोग करते हैं।',
    cookiesTableColName: 'पहचानकर्ता',
    cookiesTableColPurpose: 'उद्देश्य',
    cookiesTableColType: 'श्रेणी',
    cookiesTableRows: [
      {name: 'cacoplaycue_state_v1', purpose: 'स्ट्रीक, नाम और नोट्स स्थानीय रूप से सहेजता है।', type: 'आवश्यक'},
      {name: 'cacoplaycue_lang', purpose: 'चुनी गई भाषा याद रखता है।', type: 'आवश्यक'},
      {name: 'cacoplaycue_consent_v1', purpose: 'GDPR / TCF v2.2 सहमति विकल्प सहेजता है।', type: 'आवश्यक'},
      {name: 'Google AdSense / DoubleClick', purpose: 'सहमति के बाद विज्ञापन प्रदर्शन और मापन।', type: 'विज्ञापन'},
    ],
    cookiesManageButton: 'कुकी प्राथमिकताएं बदलें',

    legalTitle: 'कानूनी सूचना',
    legalMetaDesc: 'CacoPlayCue (bastelar.com) के प्रकाशक की पहचान और कानूनी शर्तें।',
    legalOwnerHeading: 'प्रकाशक पहचान',
    legalOwnerItems: [
      {label: 'प्रकाशक', value: 'Proyecto Bastelar — bastelar.com'},
      {label: 'स्थान', value: 'मैड्रिड, स्पेन (यूरोपीय संघ)'},
      {label: 'संपर्क ईमेल', value: 'contacto@bastelar.com'},
      {label: 'कर / पंजीकरण विवरण', value: 'अधिकृत अनुरोध पर contacto@bastelar.com के माध्यम से उपलब्ध।'},
      {label: 'आधिकारिक डोमेन', value: 'https://cacoplaycue.bastelar.com'},
    ],
    legalTermsHeading: 'उपयोग की शर्तें',
    legalTermsBody: 'सभी केस, SVG नक्शे और कोड Proyecto Bastelar की संपत्ति हैं और निःशुल्क उपयोग के लिए हैं।',

    contactTitle: 'संपर्क और सहायता',
    contactMetaDesc: 'तकनीकी सहायता या गोपनीयता प्रश्नों के लिए contacto@bastelar.com पर संपर्क करें।',
    contactIntro: 'तकनीकी सहायता, नए केस सुझाव या गोपनीयता अधिकारों के लिए contacto@bastelar.com पर लिखें।',
    contactReasonsTitle: 'संपर्क करने के कारण',
    contactReasons: [
      'तकनीकी सहायता या प्रिंटिंग मदद।',
      'नए केस या अनुवाद सुझाव।',
      'GDPR और गोपनीयता अधिकार।',
    ],
    contactDirectEmailLabel: 'सीधा ईमेल',
    contactFormName: 'नाम',
    contactFormEmail: 'ईमेल',
    contactFormTopic: 'विषय',
    contactTopicOptions: ['तकनीकी सहायता', 'केस सुझाव', 'गोपनीयता / GDPR', 'कानूनी पूछताछ'],
    contactFormMessage: 'संदेश',
    contactFormSubmit: 'ईमेल ड्राफ़्ट खोलें (mailto:)',
    contactFormCopy: 'संदेश कॉपी करें',
    contactFormReadyNotice: 'contacto@bastelar.com के लिए ईमेल तैयार है।',
    contactFormCopiedNotice: 'संदेश कॉपी हो गया — contacto@bastelar.com पर भेजें।',

    walkthroughTitle: 'व्यावहारिक उदाहरण: केस CPC-01 को चरण-दर-चरण सुलझाना',
    walkthroughLead: 'देखें कि 90 सेकंड के राउंड में SVG नक्शे और पक्के सुरागों से चोर का झूठ कैसे पकड़ा जाता है।',
    walkthroughSteps: [
      {heading: 'चरण 1: सार्वजनिक सुराग पढ़ें', body: 'CPC-01 में 22:15 पर वॉल्ट सेंसर बजा और ईस्ट गैलरी का दरवाजा अंदर से बंद था।'},
      {heading: 'चरण 2: बहाने पर सवाल पूछें', body: 'चोर सीधे ईस्ट गैलरी से कोर्टयार्ड जाने का दावा करता है, जिसे नागरिक चुनौती देता है।'},
      {heading: 'चरण 3: विरोधाभास साबित करें', body: 'पुलिस बंद दरवाजे की पुष्टि करती है और समूह चोर को पकड़ लेता है।'},
    ],
    discreteGearHeading: 'ऑफ़लाइन यात्रा विकल्प',
    discreteGearNote: 'स्क्रीन-मुक्त खेल के लिए पारंपरिक कार्ड सेट भी उपयोगी रहते हैं।',
    discreteGearLinkLabel: 'सोशल डिडक्शन बोर्ड गेम्स देखें',
    discreteGearHref: 'https://www.amazon.com/s?k=social+deduction+board+game+hidden+roles',
  },

  ru: {
    backToGame: 'Вернуться к игре',
    lastUpdatedLabel: 'Обновлено: декабрь 2026',
    navAbout: 'О нас',
    navPrivacy: 'Конфиденциальность',
    navCookies: 'Cookies',
    navLegal: 'Правовая информация',
    navContact: 'Контакты',
    navCookieSettings: 'Настройки cookies',

    consentTitle: 'Конфиденциальность и файлы cookie (GDPR / IAB TCF v2.2)',
    consentBody:
      'CacoPlayCue сохраняет серию, имена и язык локально в браузере. С вашего согласия Google AdSense и партнёры используют cookie (включая DoubleClick) для показа рекламы.',
    consentAcceptAll: 'Принять все',
    consentEssentialOnly: 'Только необходимые',
    consentManage: 'Настроить',
    consentSavePrefs: 'Сохранить выбор',
    consentEssentialTitle: 'Необходимое локальное хранилище (всегда активно)',
    consentEssentialDesc: 'Сохраняет очки, имена, заметки и язык локально без сервера.',
    consentAdsTitle: 'Реклама и измерения (Google AdSense / TCF v2.2)',
    consentAdsDesc: 'Разрешает Google и партнёрам TCF v2.2 показывать рекламу.',
    consentTcfNote: 'Соответствует нормам GDPR ЕС и IAB TCF v2.2.',

    aboutTitle: 'О проекте Bastelar и CacoPlayCue',
    aboutMetaDesc: 'Узнайте о команде bastelar.com, нашей миссии и проверке детективных сценариев.',
    aboutParagraphs: [
      'Bastelar (bastelar.com) — независимый проект из Мадрида, Испания (ЕС), создающий бесплатные логические и образовательные веб-инструменты.',
      'CacoPlayCue позволяет играть в социальную дедукцию без регистрации, серверов и API искусственного интеллекта.',
      'Все дела, схемы SVG и переводы на 10 языков проверяются вручную на логическую строгость.',
    ],
    aboutPillarsTitle: 'Наши принципы',
    aboutPillars: [
      '100% локальная и детерминированная логика в браузере.',
      'Проверенные схемы, датчики и алиби в каждом деле.',
      'Прозрачность по GDPR и прямая связь: contacto@bastelar.com.',
    ],

    privacyTitle: 'Политика конфиденциальности',
    privacyMetaDesc: 'Политика конфиденциальности CacoPlayCue с условиями Google AdSense, DoubleClick и правами GDPR.',
    privacyIntro: 'Данная политика описывает локальное хранение данных и рекламные сервисы на cacoplaycue.bastelar.com.',
    privacyAdSenseHeading: 'Google AdSense и сторонние рекламные cookie',
    privacyAdSenseBody:
      'Сторонние поставщики, включая Google, используют файлы cookie (например, cookie DoubleClick) для показа рекламы на основе предыдущих посещений пользователем этого или других сайтов в Интернете.',
    privacyGoogleSettingsLabel: 'Отключить персонализированную рекламу в Google Ads Settings (adssettings.google.com)',
    privacyAboutAdsLabel: 'Управление сторонними cookie на AboutAds.info (aboutads.info/choices)',
    privacyLocalHeading: 'Локальное хранилище браузера',
    privacyLocalBody: 'Статистика, имена и заметки хранятся только в localStorage вашего браузера.',
    privacyRightsHeading: 'Права по GDPR',
    privacyRightsBody: 'По вопросам доступа, исправления или удаления пишите на contacto@bastelar.com.',

    cookiesTitle: 'Политика использования файлов cookie',
    cookiesMetaDesc: 'Подробное описание localStorage и cookie Google AdSense на CacoPlayCue.',
    cookiesIntro: 'Мы используем техническое локальное хранилище и, с вашего согласия, cookie Google AdSense по стандарту TCF v2.2.',
    cookiesTableColName: 'Идентификатор',
    cookiesTableColPurpose: 'Назначение',
    cookiesTableColType: 'Категория',
    cookiesTableRows: [
      {name: 'cacoplaycue_state_v1', purpose: 'Хранит серию, имена и заметки локально.', type: 'Необходимое'},
      {name: 'cacoplaycue_lang', purpose: 'Запоминает выбранный язык.', type: 'Необходимое'},
      {name: 'cacoplaycue_consent_v1', purpose: 'Сохраняет выбор согласия GDPR / TCF v2.2.', type: 'Необходимое'},
      {name: 'Google AdSense / DoubleClick', purpose: 'Показ и измерение рекламы с вашего согласия.', type: 'Реклама'},
    ],
    cookiesManageButton: 'Изменить настройки cookies',

    legalTitle: 'Правовая информация',
    legalMetaDesc: 'Сведения о владельце и правовые условия CacoPlayCue (bastelar.com).',
    legalOwnerHeading: 'Сведения о владельце',
    legalOwnerItems: [
      {label: 'Издатель', value: 'Proyecto Bastelar — bastelar.com'},
      {label: 'Местоположение', value: 'Мадрид, Испания (Европейский союз)'},
      {label: 'Email для связи', value: 'contacto@bastelar.com'},
      {label: 'Налоговые данные', value: 'Предоставляются по официальному запросу через contacto@bastelar.com.'},
      {label: 'Канонический домен', value: 'https://cacoplaycue.bastelar.com'},
    ],
    legalTermsHeading: 'Интеллектуальная собственность',
    legalTermsBody: 'Сценарии, схемы SVG и код принадлежат Proyecto Bastelar и бесплатны для личного и учебного использования.',

    contactTitle: 'Контакты и поддержка',
    contactMetaDesc: 'Свяжитесь с командой CacoPlayCue по адресу contacto@bastelar.com.',
    contactIntro: 'Напишите на contacto@bastelar.com или заполните форму ниже для поддержки, идей или запросов GDPR.',
    contactReasonsTitle: 'По каким вопросам писать',
    contactReasons: [
      'Техническая поддержка и печать дел.',
      'Предложения по новым сценариям и переводам.',
      'Права на конфиденциальность (GDPR).',
    ],
    contactDirectEmailLabel: 'Прямой email',
    contactFormName: 'Имя',
    contactFormEmail: 'Email',
    contactFormTopic: 'Тема',
    contactTopicOptions: ['Техподдержка', 'Идея дела / перевод', 'Права GDPR', 'Правовой вопрос'],
    contactFormMessage: 'Сообщение',
    contactFormSubmit: 'Открыть письмо (mailto:)',
    contactFormCopy: 'Копировать текст',
    contactFormReadyNotice: 'Черновик письма на contacto@bastelar.com подготовлен.',
    contactFormCopiedNotice: 'Текст скопирован для отправки на contacto@bastelar.com.',

    walkthroughTitle: 'Практический пример: разбор дела CPC-01 по шагам',
    walkthroughLead: 'Сопоставление открытых улик и датчиков на схеме SVG помогает раскрыть Вора за 90 секунд.',
    walkthroughSteps: [
      {heading: 'Шаг 1: Изучите открытые факты', body: 'В CPC-01 датчик хранилища сработал в 22:15, а дверь из галереи во двор была заперта.'},
      {heading: 'Шаг 2: Проверьте алиби', body: 'Вор утверждает, что вышел прямо из галереи во двор — задайте вопрос о конкретной двери.'},
      {heading: 'Шаг 3: Вынесите вердикт', body: 'Полиция подтверждает засов, и группа верно обвиняет Вора.'},
    ],
    discreteGearHeading: 'Настольный вариант для поездок',
    discreteGearNote: 'Классические карточные наборы со скрытыми ролями удобно сочетать с таймером CacoPlayCue.',
    discreteGearLinkLabel: 'Смотреть настольные игры на дедукцию',
    discreteGearHref: 'https://www.amazon.com/s?k=social+deduction+board+game+hidden+roles',
  },

  zh: {
    backToGame: '返回游戏',
    lastUpdatedLabel: '最后更新：2026年12月',
    navAbout: '关于我们',
    navPrivacy: '隐私政策',
    navCookies: 'Cookie 政策',
    navLegal: '法律声明',
    navContact: '联系我们',
    navCookieSettings: 'Cookie 设置',

    consentTitle: '隐私与 Cookie 偏好设置 (GDPR / IAB TCF v2.2)',
    consentBody:
      'CacoPlayCue 仅在您的浏览器本地保存连胜纪录、玩家姓名和语言设置。经您同意后，Google AdSense 及其合作伙伴可使用 Cookie（例如 DoubleClick Cookie）展示广告。',
    consentAcceptAll: '全部接受',
    consentEssentialOnly: '仅必要项',
    consentManage: '管理偏好',
    consentSavePrefs: '保存设置',
    consentEssentialTitle: '必要本地存储（始终启用）',
    consentEssentialDesc: '在本地保存连胜、姓名、笔记和语言选择，无需上传服务器。',
    consentAdsTitle: '广告与衡量 (Google AdSense / TCF v2.2)',
    consentAdsDesc: '允许 Google 与 TCF v2.2 合作伙伴依据您的选择展示广告。',
    consentTcfNote: '符合欧盟 GDPR 与 IAB TCF v2.2 规范，可随时在页脚更改。',

    aboutTitle: '关于 CacoPlayCue 与 Bastelar',
    aboutMetaDesc: '了解 bastelar.com 团队、我们的教育与聚会推理设计理念以及案件核验流程。',
    aboutParagraphs: [
      'Bastelar (bastelar.com) 是位于西班牙马德里（欧盟）的独立网页工程与益智工具团队，致力于提供免费、无需注册的逻辑推理游戏。',
      'CacoPlayCue 让好友与家庭无需下载应用、无需账号、也无需付费 AI 接口即可游玩社交推理。',
      '所有案件剧本、SVG 平面图与 10 种语言翻译均经过人工逻辑校验，确保每一局公平可解。',
    ],
    aboutPillarsTitle: '内容与技术准则',
    aboutPillars: [
      '100% 本地确定性运行，无后台数据库或 AI 配额限制。',
      '所有监控盲区、门锁与时间线均经过核验。',
      '遵守欧盟隐私规范，直接联系邮箱：contacto@bastelar.com。',
    ],

    privacyTitle: '隐私政策',
    privacyMetaDesc: 'CacoPlayCue 隐私政策，包含 Google AdSense 与 DoubleClick Cookie 说明及退订链接。',
    privacyIntro: '本隐私政策说明 cacoplaycue.bastelar.com 如何处理本地浏览器数据与第三方广告服务。',
    privacyAdSenseHeading: 'Google AdSense 与第三方广告 Cookie',
    privacyAdSenseBody:
      '包括 Google 在内的第三方供应商会使用 Cookie（例如 DoubleClick Cookie），根据用户之前对本网站或其他网站的访问情况投放广告。',
    privacyGoogleSettingsLabel: '前往 Google 广告设置停用个性化广告 (adssettings.google.com)',
    privacyAboutAdsLabel: '前往 AboutAds.info 管理第三方广告 Cookie (aboutads.info/choices)',
    privacyLocalHeading: '本地浏览器存储（无后端）',
    privacyLocalBody: '您的战绩、昵称和笔记仅存储在本地浏览器的 localStorage 中。',
    privacyRightsHeading: 'GDPR 数据权利',
    privacyRightsBody: '如需访问、更正或删除相关权益，请联系 contacto@bastelar.com。',

    cookiesTitle: 'Cookie 政策',
    cookiesMetaDesc: 'CacoPlayCue 的必要 localStorage 键值与 Google AdSense Cookie 详情。',
    cookiesIntro: '我们使用必要本地存储来保持游戏进度，并在您同意后按 TCF v2.2 标准使用 Google AdSense Cookie。',
    cookiesTableColName: '名称 / 提供方',
    cookiesTableColPurpose: '用途',
    cookiesTableColType: '类别',
    cookiesTableRows: [
      {name: 'cacoplaycue_state_v1', purpose: '本地保存连胜、玩家名称与笔记。', type: '必要'},
      {name: 'cacoplaycue_lang', purpose: '记住界面语言选择。', type: '必要'},
      {name: 'cacoplaycue_consent_v1', purpose: '记录您的 GDPR / TCF v2.2 同意选择。', type: '必要'},
      {name: 'Google AdSense / DoubleClick', purpose: '在获得同意后用于广告展示与效果衡量。', type: '广告'},
    ],
    cookiesManageButton: '修改 Cookie 偏好',

    legalTitle: '法律声明',
    legalMetaDesc: 'CacoPlayCue (bastelar.com) 的运营主体身份与法律条款。',
    legalOwnerHeading: '运营主体信息',
    legalOwnerItems: [
      {label: '运营方', value: 'Proyecto Bastelar — bastelar.com'},
      {label: '所在地', value: '西班牙马德里（欧盟）'},
      {label: '联系邮箱', value: 'contacto@bastelar.com'},
      {label: '税务登记信息', value: '应主管机关或合法权利人正式请求，通过 contacto@bastelar.com 提供。'},
      {label: '规范域名', value: 'https://cacoplaycue.bastelar.com'},
    ],
    legalTermsHeading: '使用条款与知识产权',
    legalTermsBody: '本站案件文本、SVG 图表与代码归 Proyecto Bastelar 所有，免费供个人与教育场景使用。',

    contactTitle: '联系与支持',
    contactMetaDesc: '通过 contacto@bastelar.com 联系 CacoPlayCue 团队。',
    contactIntro: '如有技术问题、剧本建议或隐私咨询，请发送邮件至 contacto@bastelar.com 或使用下方表单。',
    contactReasonsTitle: '联系范围',
    contactReasons: [
      '技术支持与打印排版反馈。',
      '新案件创意与多语言翻译建议。',
      'GDPR 隐私与 Cookie 合规咨询。',
    ],
    contactDirectEmailLabel: '官方邮箱',
    contactFormName: '姓名',
    contactFormEmail: '电子邮箱',
    contactFormTopic: '主题',
    contactTopicOptions: ['技术支持', '案件或翻译建议', '隐私与 GDPR 权利', '法律咨询'],
    contactFormMessage: '留言内容',
    contactFormSubmit: '打开邮件客户端 (mailto:)',
    contactFormCopy: '复制内容',
    contactFormReadyNotice: '已为您准备好发送至 contacto@bastelar.com 的邮件草稿。',
    contactFormCopiedNotice: '已复制，可发送至 contacto@bastelar.com。',

    walkthroughTitle: '实战示例：分步破解案件 CPC-01',
    walkthroughLead: '了解如何把公开证据与 SVG 平面图结合起来，在 90 秒内戳穿盗贼的伪证。',
    walkthroughSteps: [
      {heading: '第 1 步：确认公开证据', body: '在 CPC-01 中，展柜室传感器于 22:15 触发，东画廊通往庭院的门从内部反锁。'},
      {heading: '第 2 步：追问通行路径', body: '若盗贼声称从东画廊直接走进庭院，市民可追问其从哪扇门离开。'},
      {heading: '第 3 步：锁定矛盾并指认', body: '警察核实反锁门记录后，全组成功指认盗贼并延续连胜。'},
    ],
    discreteGearHeading: '无屏幕聚会备选',
    discreteGearNote: '外出旅行时，传统实体身份推理桌游也可搭配本计时器一起使用。',
    discreteGearLinkLabel: '查看实体社交推理桌游',
    discreteGearHref: 'https://www.amazon.com/s?k=social+deduction+board+game+hidden+roles',
  },

  ja: {
    backToGame: 'ゲームに戻る',
    lastUpdatedLabel: '最終更新: 2026年12月',
    navAbout: '運営者情報',
    navPrivacy: 'プライバシーポリシー',
    navCookies: 'Cookieポリシー',
    navLegal: '法的表記',
    navContact: 'お問い合わせ',
    navCookieSettings: 'Cookie設定',

    consentTitle: 'プライバシーとCookie設定 (GDPR / IAB TCF v2.2)',
    consentBody:
      'CacoPlayCue は連勝記録・プレイヤー名・言語設定をブラウザ内に保存します。ご同意いただいた場合、Google AdSense およびパートナーが広告配信のため Cookie（DoubleClick Cookie など）を使用します。',
    consentAcceptAll: 'すべて同意',
    consentEssentialOnly: '必須のみ',
    consentManage: '設定を管理',
    consentSavePrefs: '設定を保存',
    consentEssentialTitle: '必須ローカルストレージ（常時有効）',
    consentEssentialDesc: 'スコア・名前・メモ・言語設定をサーバー送信なしでブラウザ内に保存します。',
    consentAdsTitle: '広告および測定 (Google AdSense / TCF v2.2)',
    consentAdsDesc: 'Google および TCF v2.2 パートナーによる広告配信を許可します。',
    consentTcfNote: 'EU GDPR および IAB TCF v2.2 に準拠しています。フッターからいつでも変更できます。',

    aboutTitle: 'CacoPlayCue と Bastelar について',
    aboutMetaDesc: 'bastelar.com の運営チーム、教育的目的、事件シナリオの検証方針をご紹介します。',
    aboutParagraphs: [
      'Bastelar（bastelar.com）は、スペイン・マドリード（EU）を拠点とする独立系のWebエンジニアリングおよび教育ゲームプロジェクトです。',
      'CacoPlayCue は会員登録やサーバー通信、有料の AI API なしで家族や友人と正体隠匿推理を楽しめるよう設計されています。',
      'すべての事件データ、SVG見取り図、10言語翻訳は編集部で論理的整合性を検証したうえで公開しています。',
    ],
    aboutPillarsTitle: '運営方針',
    aboutPillars: [
      '100%ブラウザ完結の決定論的ロジック。',
      '防犯カメラの死角や施錠扉の整合性を事前検証。',
      'EU基準の透明性と contacto@bastelar.com での直接サポート。',
    ],

    privacyTitle: 'プライバシーポリシー',
    privacyMetaDesc: 'Google AdSense と DoubleClick Cookie の明記を含む CacoPlayCue のプライバシーポリシー。',
    privacyIntro: '本ポリシーは cacoplaycue.bastelar.com におけるローカル保存と第三者広告の取り扱いを説明します。',
    privacyAdSenseHeading: 'Google AdSense および第三者配信事業者の Cookie',
    privacyAdSenseBody:
      'Google を含む第三者配信事業者は、ユーザーが本サイトや他のウェブサイトに過去にアクセスした際の情報に基づいて広告を配信するため、Cookie（DoubleClick Cookie など）を使用します。',
    privacyGoogleSettingsLabel: 'Google 広告設定でパーソナライズ広告を無効にする (adssettings.google.com)',
    privacyAboutAdsLabel: 'AboutAds.info で第三者 Cookie を管理する (aboutads.info/choices)',
    privacyLocalHeading: 'ブラウザ内ローカル保存',
    privacyLocalBody: '連勝数やメモはお客様の端末の localStorage にのみ保存されます。',
    privacyRightsHeading: 'GDPR に基づく権利',
    privacyRightsBody: '開示・訂正・削除等のご相談は contacto@bastelar.com までご連絡ください。',

    cookiesTitle: 'Cookie ポリシー',
    cookiesMetaDesc: 'CacoPlayCue の必須 localStorage と Google AdSense Cookie の詳細。',
    cookiesIntro: 'ゲーム進行の保存に必須ストレージを使用し、同意いただいた場合に限り TCF v2.2 に準拠した Google AdSense Cookie を利用します。',
    cookiesTableColName: '識別子 / 提供元',
    cookiesTableColPurpose: '目的',
    cookiesTableColType: '区分',
    cookiesTableRows: [
      {name: 'cacoplaycue_state_v1', purpose: '連勝数・名前・メモをローカル保存します。', type: '必須'},
      {name: 'cacoplaycue_lang', purpose: '選択中の言語を記憶します。', type: '必須'},
      {name: 'cacoplaycue_consent_v1', purpose: 'GDPR / TCF v2.2 の同意設定を保存します。', type: '必須'},
      {name: 'Google AdSense / DoubleClick', purpose: '同意に基づく広告配信および測定。', type: '広告'},
    ],
    cookiesManageButton: 'Cookie 設定を変更する',

    legalTitle: '法的表記',
    legalMetaDesc: 'CacoPlayCue (bastelar.com) の運営責任者情報および利用規約。',
    legalOwnerHeading: '運営責任者情報',
    legalOwnerItems: [
      {label: '運営者', value: 'Proyecto Bastelar — bastelar.com'},
      {label: '所在地', value: 'スペイン・マドリード（欧州連合）'},
      {label: '連絡先メール', value: 'contacto@bastelar.com'},
      {label: '税務・登録情報', value: '関係当局または正当な権利者からの正式な請求に基づき contacto@bastelar.com にて開示します。'},
      {label: '正規ドメイン', value: 'https://cacoplaycue.bastelar.com'},
    ],
    legalTermsHeading: '知的財産権と利用条件',
    legalTermsBody: '事件テキスト、SVG図面、ソースコードは Proyecto Bastelar に帰属し、個人・教育目的で無料利用できます。',

    contactTitle: 'お問い合わせ',
    contactMetaDesc: '不具合報告・ご提案・プライバシーに関するお問い合わせは contacto@bastelar.com まで。',
    contactIntro: 'contacto@bastelar.com 宛てに直接メールいただくか、下記フォームをご利用ください。',
    contactReasonsTitle: 'お問い合わせ内容の例',
    contactReasons: [
      '技術サポートや印刷レイアウトの不具合報告。',
      '新しい事件シナリオや翻訳改善のご提案。',
      'GDPR およびプライバシー権利に関するご相談。',
    ],
    contactDirectEmailLabel: '公式連絡先メール',
    contactFormName: 'お名前',
    contactFormEmail: 'メールアドレス',
    contactFormTopic: '件名',
    contactTopicOptions: ['技術サポート', '事件・翻訳の提案', 'プライバシー / GDPR', '法的事項'],
    contactFormMessage: 'メッセージ',
    contactFormSubmit: 'メールを作成 (mailto:)',
    contactFormCopy: '本文をコピー',
    contactFormReadyNotice: 'contacto@bastelar.com 宛てのメール下書きを開きました。',
    contactFormCopiedNotice: 'コピーしました。contacto@bastelar.com 宛てにお送りください。',

    walkthroughTitle: '実践例：事件 CPC-01 をステップごとに解く',
    walkthroughLead: '公開証拠とSVG見取り図を組み合わせて、90秒以内に泥棒の矛盾を突き止める流れを紹介します。',
    walkthroughSteps: [
      {heading: 'ステップ1：公開証拠を確認', body: 'CPC-01 では 22:15 に展示室センサーが反応し、東ギャラリーから中庭への扉は内側から施錠されていました。'},
      {heading: 'ステップ2：経路を質問', body: '泥棒が東ギャラリーから直接中庭へ出たと主張したら、どの扉を使ったか問い詰めます。'},
      {heading: 'ステップ3：矛盾を証明して告発', body: '警察が施錠記録を裏付け、グループで泥棒を特定して連勝を伸ばします。'},
    ],
    discreteGearHeading: 'オフライン用カードゲーム',
    discreteGearNote: '電源のない旅行先では、市販の正体隠匿カードゲームと本タイマーの併用もおすすめです。',
    discreteGearLinkLabel: '正体隠匿系ボードゲームを見る',
    discreteGearHref: 'https://www.amazon.co.jp/s?k=正体隠匿+ボードゲーム',
  },
};
