export type LanguageCode = 'en' | 'ur' | 'ar' | 'es' | 'fr' | 'de';

export interface LanguageOption {
  code: LanguageCode;
  label: string;
  nativeLabel: string;
  flag: string;
  isRtl: boolean;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: 'en', label: 'English', nativeLabel: 'English', flag: '🇺🇸', isRtl: false },
  { code: 'ur', label: 'Urdu', nativeLabel: 'اردو', flag: '🇵🇰', isRtl: true },
  { code: 'ar', label: 'Arabic', nativeLabel: 'العربية', flag: '🇦🇪', isRtl: true },
  { code: 'es', label: 'Spanish', nativeLabel: 'Español', flag: '🇪🇸', isRtl: false },
  { code: 'fr', label: 'French', nativeLabel: 'Français', flag: '🇫🇷', isRtl: false },
  { code: 'de', label: 'German', nativeLabel: 'Deutsch', flag: '🇩🇪', isRtl: false },
];

export interface TranslationStrings {
  nav: {
    home: string;
    services: string;
    work: string;
    about: string;
    contact: string;
    staff: string;
    startProject: string;
  };
  hero: {
    badge: string;
    headlinePart1: string;
    headlineHighlight: string;
    tagline: string;
    ctaPrimary: string;
    ctaSecondary: string;
    proofHappyClients: string;
    proofRating: string;
    proofCustomCode: string;
    proofUptime: string;
  };
  reviews: {
    sectionTitle: string;
    sectionSubtitle: string;
    verifiedClient: string;
  };
  pillars: {
    title: string;
    subtitle: string;
  };
  founders: {
    sectionBadge: string;
    title: string;
    subtitle: string;
    role: string;
    availability: string;
  };
  services: {
    badge: string;
    title: string;
    subtitle: string;
    selectPlan: string;
    addonsTitle: string;
  };
  work: {
    badge: string;
    title: string;
    subtitle: string;
  };
  staffModal: {
    warningTitle: string;
    warningSubtitle: string;
    btnContinue: string;
    btnGoBack: string;
  };
  contact: {
    badge: string;
    title: string;
    subtitle: string;
    sendBtn: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, TranslationStrings> = {
  en: {
    nav: {
      home: 'Home',
      services: 'Services',
      work: 'Work',
      about: 'About',
      contact: 'Contact',
      staff: 'Staff',
      startProject: 'Start Project',
    },
    hero: {
      badge: 'Direct Developer Studio • Zero Middlemen',
      headlinePart1: 'We build full working websites',
      headlineHighlight: 'from scratch.',
      tagline: 'Design, development, SEO, ads, hosting, and workflow automation included with direct founder access.',
      ctaPrimary: 'Start a Project',
      ctaSecondary: 'Explore Plans & Scope',
      proofHappyClients: '40+ Happy Clients',
      proofRating: '4.9/5 Rating',
      proofCustomCode: '100% Bespoke Code',
      proofUptime: 'Zero-Downtime Releases',
    },
    reviews: {
      sectionTitle: 'Trusted by High-Performing Teams',
      sectionSubtitle: 'Real reviews from founders, agency operators, and tech leaders worldwide.',
      verifiedClient: 'Verified Client',
    },
    pillars: {
      title: 'Our Engineering Philosophy',
      subtitle: 'Precision craftsmanship without bloated CMS platforms or slow templates.',
    },
    founders: {
      sectionBadge: 'Founders & Core Engineers',
      title: 'Direct Access to the Builders',
      subtitle: 'No account managers or junior outsourcers. You work directly with Huzaif & Muhammad.',
      role: 'Developer',
      availability: 'Accepting Selected Q3/Q4 Projects',
    },
    services: {
      badge: 'Interactive Scope & Pricing',
      title: 'Modular Frontend & Infrastructure Tiers',
      subtitle: 'Pick the foundational tier and optional growth add-ons tailored to your roadmap.',
      selectPlan: 'Request This Plan',
      addonsTitle: 'Growth & Infrastructure Add-Ons',
    },
    work: {
      badge: 'Production Showcase',
      title: 'Built with Precision',
      subtitle: 'High-speed web platforms, bespoke web applications, and landing experiences.',
    },
    staffModal: {
      warningTitle: 'Internal Staff Portal Only',
      warningSubtitle: 'Notice: This area is reserved exclusively for Vayrox Development engineers and founders (Huzaif & Muhammad). It contains internal lead CRM records and system telemetry. It is not a customer service.',
      btnContinue: 'I am a Staff Member (Continue)',
      btnGoBack: 'I am a Visitor / Client (Go Back)',
    },
    contact: {
      badge: 'Direct Founder Inquiry',
      title: 'Let’s Build Your Next Website',
      subtitle: 'Submit your requirements directly to Huzaif and Muhammad for an accurate scope and timeline.',
      sendBtn: 'Transmit Direct Inquiry',
    },
  },
  ur: {
    nav: {
      home: 'ہوم',
      services: 'سروسز',
      work: 'ہمارا کام',
      about: 'ہمارے بارے میں',
      contact: 'رابطہ',
      staff: 'عملہ لاگ اِن',
      startProject: 'پروجیکٹ شروع کریں',
    },
    hero: {
      badge: 'براہ راست ڈویلپرز اسٹوڈیو • بغیر کسی تیسرے فرد کے',
      headlinePart1: 'ہم مکمل فعال ویب سائٹس بناتے ہیں',
      headlineHighlight: 'بالکل شروع سے۔',
      tagline: 'ڈیزائن، ڈویلپمنٹ، ایس ای او، اشتہارات، کلاؤڈ ہوسٹنگ اور آٹومیشن — بانیوں سے براہ راست رابطہ۔',
      ctaPrimary: 'پروجیکٹ شروع کریں',
      ctaSecondary: 'پلانز اور اسکوپ دیکھیں',
      proofHappyClients: '40+ مطمئن کلائنٹس',
      proofRating: '4.9/5 ریٹنگ',
      proofCustomCode: '100% کسٹم کوڈ',
      proofUptime: 'زیرو ڈاؤن ٹائم سروس',
    },
    reviews: {
      sectionTitle: 'عالمی معیار کے کلائنٹس کا اعتماد',
      sectionSubtitle: 'دنیا بھر کے بانیوں اور ایجنسیوں کے حقیقی تاثرات۔',
      verifiedClient: 'تصدیق شدہ کلائنٹ',
    },
    pillars: {
      title: 'ہمارے انجینیئرنگ اصول',
      subtitle: 'بغیر کسی ٹیمپلیٹ یا سست ورڈپریس کے اعلیٰ ترین کوڈنگ۔',
    },
    founders: {
      sectionBadge: 'بانی اور چیف انجینیئرز',
      title: 'براہ راست کوڈ لکھنے والوں سے ملیں',
      subtitle: 'کوئی ایجنٹ نہیں — حذیف اور محمد آپ کے پروجیکٹ پر خود کام کرتے ہیں۔',
      role: 'ڈویلپر',
      availability: 'نئے پروجیکٹس دستیاب ہیں',
    },
    services: {
      badge: 'پیکجز اور قیمتیں',
      title: 'فرنٹ اینڈ اور کلاؤڈ پلانز',
      subtitle: 'اپنی ضرورت کے مطابق بنیادی پلان اور مطلوبہ ایڈ آنز منتخب کریں۔',
      selectPlan: 'یہ پلان منتخب کریں',
      addonsTitle: 'اضافی سروسز اور ایڈ آنز',
    },
    work: {
      badge: 'ہمارے پروجیکٹس',
      title: 'اعلیٰ صلاحیت کا حامل کام',
      subtitle: 'تیز ترین ویب ایپس اور جدید پورٹ فولیو ویب سائٹس۔',
    },
    staffModal: {
      warningTitle: 'صرف عملے اور بانیوں کے لیے مخصوص',
      warningSubtitle: 'توجہ فرمائیں: یہ پورٹل صرف ویروکس ڈویلپمنٹ کے بانیوں (حذیف اور محمد) اور عملے کے لیے ہے۔ یہ کلائنٹ فیچر نہیں ہے۔',
      btnContinue: 'میں عملے کا رُکن ہوں (آگے بڑھیں)',
      btnGoBack: 'میں کلائنٹ ہوں (واپس جائیں)',
    },
    contact: {
      badge: 'براہ راست رابطہ',
      title: 'آئیے مل کر آپ کی ویب سائٹ بنائیں',
      subtitle: 'حذیف اور محمد کو اپنے پروجیکٹ کی تفصیلات بھیجیں تاکہ فوری تخمینہ مل سکے۔',
      sendBtn: 'انکوائری بھیجیں',
    },
  },
  ar: {
    nav: {
      home: 'الرئيسية',
      services: 'الخدمات',
      work: 'أعمالنا',
      about: 'عن الاستوديو',
      contact: 'اتصل بنا',
      staff: 'دخول الموظفين',
      startProject: 'ابدأ مشروعك',
    },
    hero: {
      badge: 'استوديو تطوير مباشر • بدون وسطاء',
      headlinePart1: 'نبني مواقع ويب كاملة ومتكاملة',
      headlineHighlight: 'من الصفر.',
      tagline: 'تصميم، وتطوير مخصص، وسيو، وإعلانات، واستضافة سحابية، وأتمتة كاملة مع وصول مباشر للمؤسسين.',
      ctaPrimary: 'ابدأ مشروعك الآن',
      ctaSecondary: 'استكشف الباقات والمواصفات',
      proofHappyClients: '+40 عميل راضٍ',
      proofRating: 'تقييم 4.9/5',
      proofCustomCode: 'كود مخصص 100%',
      proofUptime: 'استقرار تام بدون توقف',
    },
    reviews: {
      sectionTitle: 'موثوق من قادة التكنولوجيا والشركات',
      sectionSubtitle: 'تقييمات حقيقية من مؤسسي الشركات حول العالم.',
      verifiedClient: 'عميل موثق',
    },
    pillars: {
      title: 'فلسفتنا البرمجية المتقدمة',
      subtitle: 'جودة هندسية استثنائية دون الاعتماد على قوالب جاهزة أو منصات بطيئة.',
    },
    founders: {
      sectionBadge: 'المؤسسون والمهندسون الرئيسيون',
      title: 'تواصل مباشر مع المطورين',
      subtitle: 'لا يوجد مدراء حسابات وسيطين — حذيف ومحمد يعملان مباشرة على كود مشروعك.',
      role: 'مطور',
      availability: 'متاح لقبول مشاريع جديدة',
    },
    services: {
      badge: 'الباقات والأسعار التفاعلية',
      title: 'باقات الواجهات الأمامية والبنية التحتية',
      subtitle: 'اختر الباقة الأساسية مع إضافات التسويق والاستضافة حسب خطتك.',
      selectPlan: 'طلب هذه الباقة',
      addonsTitle: 'إضافات النمو والبنية التحتية',
    },
    work: {
      badge: 'معرض الإنجازات',
      title: 'صنعت بدقة متناهية',
      subtitle: 'منصات سريعة وتطبيقات ويب متقدمة تواكب أعلى المعايير.',
    },
    staffModal: {
      warningTitle: 'بوابة موظفي الاستوديو فقط',
      warningSubtitle: 'تنبيه: هذه المنطقة مخصصة حصرياً لمهندسي ومؤسسي فايروكس ديفلوبمنت (حذيف ومحمد). إنها ليست ميزة عامة للعملاء.',
      btnContinue: 'أنا عضو في الفريق (متابعة)',
      btnGoBack: 'أنا زائر / عميل (العودة للرئيسية)',
    },
    contact: {
      badge: 'طلب مباشر للمؤسسين',
      title: 'لنبدأ في بناء موقعك القادم',
      subtitle: 'أرسل تفاصيل مشروعك إلى حذيف ومحمد للحصول على خطة عمل وجدول زمني دقيق.',
      sendBtn: 'إرسال الطلب',
    },
  },
  es: {
    nav: {
      home: 'Inicio',
      services: 'Servicios',
      work: 'Proyectos',
      about: 'Nosotros',
      contact: 'Contacto',
      staff: 'Personal',
      startProject: 'Empezar Proyecto',
    },
    hero: {
      badge: 'Estudio de Desarrolladores Directos • Sin Intermediarios',
      headlinePart1: 'Creamos sitios web completos',
      headlineHighlight: 'desde cero.',
      tagline: 'Diseño, desarrollo, SEO, anuncios, alojamiento en la nube y automatización incluidos.',
      ctaPrimary: 'Iniciar un Proyecto',
      ctaSecondary: 'Explorar Planes y Alcance',
      proofHappyClients: '+40 Clientes Satisfechos',
      proofRating: 'Calificación 4.9/5',
      proofCustomCode: '100% Código a Medida',
      proofUptime: 'Lanzamientos Sin Caídas',
    },
    reviews: {
      sectionTitle: 'La Confianza de Equipos Globales',
      sectionSubtitle: 'Reseñas reales de fundadores y agencias internacionales.',
      verifiedClient: 'Cliente Verificado',
    },
    pillars: {
      title: 'Nuestra Filosofía de Ingeniería',
      subtitle: 'Código artesanal de alto rendimiento sin plantillas lentas ni plugins innecesarios.',
    },
    founders: {
      sectionBadge: 'Fundadores e Ingenieros',
      title: 'Acceso Directo a los Creadores',
      subtitle: 'Sin intermediarios: trabajas directamente con Huzaif y Muhammad.',
      role: 'Desarrollador',
      availability: 'Aceptando Proyectos Seleccionados',
    },
    services: {
      badge: 'Planes y Alcance',
      title: 'Niveles Frontend e Infraestructura',
      subtitle: 'Elige tu nivel fundacional y complementos de crecimiento.',
      selectPlan: 'Solicitar Este Plan',
      addonsTitle: 'Complementos de Crecimiento e Infraestructura',
    },
    work: {
      badge: 'Galería de Proyectos',
      title: 'Construido con Precisión',
      subtitle: 'Plataformas web ultra rápidas y aplicaciones interactivas modernas.',
    },
    staffModal: {
      warningTitle: 'Área Restringida para Personal',
      warningSubtitle: 'Aviso: Esta sección es de uso exclusivo para los fundadores e ingenieros de Vayrox Development. No es una función pública.',
      btnContinue: 'Soy Miembro del Equipo (Continuar)',
      btnGoBack: 'Soy Visitante / Cliente (Regresar)',
    },
    contact: {
      badge: 'Contacto Directo',
      title: 'Construyamos tu Próximo Sitio Web',
      subtitle: 'Envía tus requisitos directamente a Huzaif y Muhammad para un presupuesto exacto.',
      sendBtn: 'Enviar Consulta Directa',
    },
  },
  fr: {
    nav: {
      home: 'Accueil',
      services: 'Services',
      work: 'Réalisations',
      about: 'À Propos',
      contact: 'Contact',
      staff: 'Équipe',
      startProject: 'Démarrer un Projet',
    },
    hero: {
      badge: 'Studio Développeurs Directs • Zéro Intermédiaire',
      headlinePart1: 'Nous créons des sites web complets',
      headlineHighlight: 'sur mesure de A à Z.',
      tagline: 'Design, développement, SEO, annonces Meta, hébergement cloud et automatisations inclus.',
      ctaPrimary: 'Démarrer un Projet',
      ctaSecondary: 'Explorer les Forfaits',
      proofHappyClients: '+40 Clients Satisfaits',
      proofRating: 'Note de 4.9/5',
      proofCustomCode: '100% Code Sur-Mesure',
      proofUptime: 'Déploiement Haute Disponibilité',
    },
    reviews: {
      sectionTitle: 'Recommandé par des Équipes Performantes',
      sectionSubtitle: 'Témoignages vérifiés de fondateurs et créateurs d’agences.',
      verifiedClient: 'Client Vérifié',
    },
    pillars: {
      title: 'Notre Philosophie d’Ingénierie',
      subtitle: 'Code ultra performant sans CMS lourds ni templates préconçus.',
    },
    founders: {
      sectionBadge: 'Fondateurs & Développeurs',
      title: 'Accès Direct aux Concepteurs',
      subtitle: 'Aucun intermédiaire : vous travaillez directement avec Huzaif et Muhammad.',
      role: 'Développeur',
      availability: 'Projets en cours de sélection',
    },
    services: {
      badge: 'Offres & Tarification',
      title: 'Niveaux Frontend & Hébergement',
      subtitle: 'Sélectionnez votre socle technique et vos extensions de croissance.',
      selectPlan: 'Choisir ce forfait',
      addonsTitle: 'Modules Complémentaires',
    },
    work: {
      badge: 'Portfolio',
      title: 'Conception de Haute Précision',
      subtitle: 'Applications web modernes et interfaces dynamiques ultra-réactives.',
    },
    staffModal: {
      warningTitle: 'Espace Réservé au Personnel',
      warningSubtitle: 'Attention : Cet espace est strictement réservé aux fondateurs et ingénieurs de Vayrox Development.',
      btnContinue: 'Je suis membre de l’équipe (Continuer)',
      btnGoBack: 'Je suis un client / visiteur (Retourner)',
    },
    contact: {
      badge: 'Contact Direct',
      title: 'Concevons Votre Nouveau Site',
      subtitle: 'Transmettez votre cahier des charges directement à Huzaif et Muhammad.',
      sendBtn: 'Envoyer la demande',
    },
  },
  de: {
    nav: {
      home: 'Startseite',
      services: 'Leistungen',
      work: 'Projekte',
      about: 'Über Uns',
      contact: 'Kontakt',
      staff: 'Mitarbeiter',
      startProject: 'Projekt Starten',
    },
    hero: {
      badge: 'Direktes Entwicklerstudio • Keine Zwischenhändler',
      headlinePart1: 'Wir bauen vollwertige Websites',
      headlineHighlight: 'von Grund auf neu.',
      tagline: 'Design, Entwicklung, SEO, Meta Ads, Cloud-Hosting und Automatisierungen aus einer Hand.',
      ctaPrimary: 'Projekt Starten',
      ctaSecondary: 'Pakete & Umfang Entdecken',
      proofHappyClients: '40+ Zufriedene Kunden',
      proofRating: '4.9/5 Bewertung',
      proofCustomCode: '100% Maßgeschneiderter Code',
      proofUptime: 'Zero-Downtime Releases',
    },
    reviews: {
      sectionTitle: 'Bewährt bei Wachstumsstarken Unternehmen',
      sectionSubtitle: 'Echte Erfahrungsberichte internationaler Gründer und Agenturen.',
      verifiedClient: 'Verifizierter Kunde',
    },
    pillars: {
      title: 'Unsere Entwicklungsphilosophie',
      subtitle: 'Maßgeschneiderte Hochleistungs-Websites ohne langsame WordPress-Vorlagen.',
    },
    founders: {
      sectionBadge: 'Gründer & Hauptentwickler',
      title: 'Direkter Kontakt zu den Entwicklern',
      subtitle: 'Keine Account Manager: Sie arbeiten direkt mit Huzaif & Muhammad.',
      role: 'Entwickler',
      availability: 'Verfügbar für ausgewählte Projekte',
    },
    services: {
      badge: 'Pakete & Preisrechner',
      title: 'Modulare Frontend & Cloud-Pläne',
      subtitle: 'Wählen Sie das passende Basis-Paket und optionale Erweiterungen.',
      selectPlan: 'Dieses Paket Anfragen',
      addonsTitle: 'Wachstums- & Infrastruktur-Addons',
    },
    work: {
      badge: 'Projekte & Showcase',
      title: 'Mit Präzision Entwickelt',
      subtitle: 'Blitzschnelle Plattformen und moderne interaktive Webauftritte.',
    },
    staffModal: {
      warningTitle: 'Interner Mitarbeiterbereich',
      warningSubtitle: 'Hinweis: Dieser Bereich ist ausschließlich den Gründern (Huzaif & Muhammad) und Mitarbeitern von Vayrox Development vorbehalten.',
      btnContinue: 'Ich bin Mitarbeiter (Weiter)',
      btnGoBack: 'Ich bin Besucher / Kunde (Zurück)',
    },
    contact: {
      badge: 'Direkte Anfrage',
      title: 'Lassen Sie uns Ihre Website bauen',
      subtitle: 'Senden Sie Ihre Anforderungen direkt an Huzaif und Muhammad.',
      sendBtn: 'Direkte Anfrage Absenden',
    },
  },
};
