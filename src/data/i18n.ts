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
      services: 'Services & Packages',
      work: 'Portfolio',
      about: 'About Us',
      contact: 'Contact',
      staff: 'Staff',
      startProject: 'Start a Project',
    },
    hero: {
      badge: 'Official Developer Portfolio • Huzaif & Muhammad',
      headlinePart1: 'We engineer custom web apps & systems',
      headlineHighlight: 'from scratch.',
      tagline: 'Explore our portfolio of high-performance web applications, bespoke admin panels, 3D interactive graphics, and business automations — working directly with Huzaif & Muhammad.',
      ctaPrimary: 'Start a Project',
      ctaSecondary: 'Explore Portfolio & Packages',
      proofHappyClients: '40+ Completed Builds',
      proofRating: '4.9/5 Star Rating',
      proofCustomCode: '100% Hand-Coded Architecture',
      proofUptime: 'High-Speed Cloud Hosting',
    },
    reviews: {
      sectionTitle: 'What Our Clients & Partners Say',
      sectionSubtitle: 'Real feedback from businesses and founders who built their digital platforms and custom systems with us.',
      verifiedClient: 'Verified Client',
    },
    pillars: {
      title: 'Engineering & Development Standards',
      subtitle: 'Clean, scalable code built from the ground up — full-stack applications, automations, and interactive experiences with zero lag.',
    },
    founders: {
      sectionBadge: 'Meet The Developers',
      title: 'Talk Directly to the Creators',
      subtitle: 'No sales agents or middlemen. You work directly with Huzaif & Muhammad.',
      role: 'Developer & Co-Founder',
      availability: 'Available for New Projects',
    },
    services: {
      badge: 'Services & Packages',
      title: 'Full-Stack Development & Automation Packages',
      subtitle: 'From dynamic digital platforms to enterprise automation suites — every package includes 1 year of free cloud hosting, SSL security, and a custom Admin Panel.',
      selectPlan: 'Choose This Plan',
      addonsTitle: 'Add-on Capabilities & Integrations',
    },
    work: {
      badge: 'Our Portfolio',
      title: 'Featured Projects & Case Studies',
      subtitle: 'Explore production web applications, custom admin portals, 3D WebGL builds, and workflow automations.',
    },
    staffModal: {
      warningTitle: 'Staff Only Login',
      warningSubtitle: 'This area is only for Huzaif and Muhammad to manage incoming orders and messages. If you are a visitor or client looking for development services, please click Go Back.',
      btnContinue: 'I am Staff (Continue)',
      btnGoBack: 'I am a Client (Go Back)',
    },
    contact: {
      badge: 'Get in Touch',
      title: 'Let’s Build Your Next Project',
      subtitle: 'Send your project vision, web application, or automation requirements directly to Huzaif and Muhammad. We reply quickly on WhatsApp and Email.',
      sendBtn: 'Send Message to Huzaif & Muhammad',
    },
  },
  ur: {
    nav: {
      home: 'ہوم',
      services: 'سروسز اور پیکجز',
      work: 'پورٹ فولیو',
      about: 'ہمارے بارے میں',
      contact: 'رابطہ',
      staff: 'عملہ لاگ اِن',
      startProject: 'پروجیکٹ شروع کریں',
    },
    hero: {
      badge: 'آفیشل ڈویلپر پورٹ فولیو • حذیف اور محمد',
      headlinePart1: 'ہم کسٹم ویب ایپس، سافٹ ویئر اور سسٹمز بناتے ہیں',
      headlineHighlight: 'بالکل شروع سے۔',
      tagline: 'حذیف اور محمد کے آفیشل پورٹ فولیو میں خوش آمدید۔ مکمل ویب ایپلی کیشنز، ایڈمن پینلز، 3D گرافکس اور بزنس آٹومیشن — بغیر کسی تیسرے فرد کے براہ راست رابطہ۔',
      ctaPrimary: 'پروجیکٹ شروع کریں',
      ctaSecondary: 'پورٹ فولیو اور پلانز دیکھیں',
      proofHappyClients: '40+ مکمل پروجیکٹس',
      proofRating: '4.9/5 ریٹنگ',
      proofCustomCode: '100% کسٹم کوڈ',
      proofUptime: 'فاسٹ کلاؤڈ ہوسٹنگ سروس',
    },
    reviews: {
      sectionTitle: 'عالمی معیار کے کلائنٹس کا اعتماد',
      sectionSubtitle: 'دنیا بھر کے بانیوں اور کلائنٹس کے حقیقی تاثرات۔',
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
      title: 'فل اسٹیک ڈویلپمنٹ اور آٹومیشن پیکجز',
      subtitle: 'اپنی ضرورت کے مطابق بنیادی پلان اور مطلوبہ ایڈ آنز منتخب کریں۔',
      selectPlan: 'یہ پلان منتخب کریں',
      addonsTitle: 'اضافی سروسز اور ایڈ آنز',
    },
    work: {
      badge: 'ہمارا پورٹ فولیو',
      title: 'نمایاں پروجیکٹس اور ورک شوکیس',
      subtitle: 'تیز رفتار ویب ایپس، کسٹم ڈیش بورڈز اور جدید آٹومیشن سسٹمز۔',
    },
    staffModal: {
      warningTitle: 'صرف عملے اور بانیوں کے لیے مخصوص',
      warningSubtitle: 'توجہ فرمائیں: یہ پورٹل صرف ویروکس ڈویلپمنٹ کے بانیوں (حذیف اور محمد) اور عملے کے لیے ہے۔ یہ کلائنٹ فیچر نہیں ہے۔',
      btnContinue: 'میں عملے کا رُکن ہوں (آگے بڑھیں)',
      btnGoBack: 'میں کلائنٹ ہوں (واپس جائیں)',
    },
    contact: {
      badge: 'براہ راست رابطہ',
      title: 'آئیے مل کر آپ کا اگلا پروجیکٹ تیار کریں',
      subtitle: 'حذیف اور محمد کو اپنے پروجیکٹ کی تفصیلات بھیجیں تاکہ فوری بات چیت ہو سکے۔',
      sendBtn: 'انکوائری بھیجیں',
    },
  },
  ar: {
    nav: {
      home: 'الرئيسية',
      services: 'الخدمات والباقات',
      work: 'معرض الأعمال',
      about: 'عن المطورين',
      contact: 'اتصل بنا',
      staff: 'دخول الموظفين',
      startProject: 'ابدأ مشروعك',
    },
    hero: {
      badge: 'معرض المطورين الرسمي • حذيف ومحمد',
      headlinePart1: 'نطور تطبيقات الويب والأنظمة المخصصة',
      headlineHighlight: 'من الصفر.',
      tagline: 'أهلاً بكم في المعرض البرمجي لحذيف ومحمد. تطبيقات ويب سريعة، لوحات تحكم مخصصة، رسوم ثلاثية الأبعاد، وأتمتة ذكية للأعمال.',
      ctaPrimary: 'ابدأ مشروعك الآن',
      ctaSecondary: 'استكشف الباقات والمعرض',
      proofHappyClients: '+40 مشروع منجز',
      proofRating: 'تقييم 4.9/5',
      proofCustomCode: 'كود مخصص 100%',
      proofUptime: 'استضافة سحابية فائقة السرعة',
    },
    reviews: {
      sectionTitle: 'موثوق من قادة التكنولوجيا والشركات',
      sectionSubtitle: 'تقييمات حقيقية من مؤسسي الشركات الذين بنوا منصاتهم معنا.',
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
      title: 'باقات تطوير الواجهات والتطبيقات الكاملة',
      subtitle: 'اختر الباقة الأساسية مع إضافات الأتمتة والاستضافة السحابية.',
      selectPlan: 'طلب هذه الباقة',
      addonsTitle: 'إضافات النمو والبنية التحتية',
    },
    work: {
      badge: 'معرض الأعمال والأنظمة',
      title: 'مشاريع ومنصات برمجية متميزة',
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
      title: 'لنبدأ العمل على مشروعك القادم',
      subtitle: 'أرسل تفاصيل مشروعك أو فكرتك إلى حذيف ومحمد للحصول على خطة عمل وجدول زمني دقيق.',
      sendBtn: 'إرسال الطلب',
    },
  },
  es: {
    nav: {
      home: 'Inicio',
      services: 'Servicios y Paquetes',
      work: 'Portfolio',
      about: 'Nosotros',
      contact: 'Contacto',
      staff: 'Personal',
      startProject: 'Empezar Proyecto',
    },
    hero: {
      badge: 'Portfolio Oficial de Desarrolladores • Huzaif & Muhammad',
      headlinePart1: 'Desarrollamos aplicaciones web y software a medida',
      headlineHighlight: 'desde cero.',
      tagline: 'Bienvenido a nuestro portfolio oficial. Creamos aplicaciones web de alto rendimiento, paneles de administración a medida, gráficos 3D y automatizaciones comerciales.',
      ctaPrimary: 'Iniciar un Proyecto',
      ctaSecondary: 'Explorar Portfolio y Planes',
      proofHappyClients: '+40 Proyectos Completados',
      proofRating: 'Calificación 4.9/5',
      proofCustomCode: '100% Código a Medida',
      proofUptime: 'Alojamiento Cloud de Alta Velocidad',
    },
    reviews: {
      sectionTitle: 'La Confianza de Equipos Globales',
      sectionSubtitle: 'Reseñas reales de fundadores y empresas que construyeron sus plataformas con nosotros.',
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
      title: 'Paquetes de Desarrollo Full-Stack y Automatización',
      subtitle: 'Elige tu nivel fundacional y complementos de crecimiento con panel de control incluido.',
      selectPlan: 'Solicitar Este Plan',
      addonsTitle: 'Complementos de Crecimiento e Infraestructura',
    },
    work: {
      badge: 'Nuestro Portfolio',
      title: 'Proyectos Destacados y Soluciones',
      subtitle: 'Plataformas web ultra rápidas, paneles a medida y automatizaciones modernas.',
    },
    staffModal: {
      warningTitle: 'Área Restringida para Personal',
      warningSubtitle: 'Aviso: Esta sección es de uso exclusivo para los fundadores e ingenieros de Vayrox Development. No es una función pública.',
      btnContinue: 'Soy Miembro del Equipo (Continuar)',
      btnGoBack: 'Soy Visitante / Cliente (Regresar)',
    },
    contact: {
      badge: 'Contacto Directo',
      title: 'Construyamos tu Próximo Proyecto',
      subtitle: 'Envía tus requisitos y visión técnica directamente a Huzaif y Muhammad.',
      sendBtn: 'Enviar Consulta Directa',
    },
  },
  fr: {
    nav: {
      home: 'Accueil',
      services: 'Services & Forfaits',
      work: 'Portfolio',
      about: 'À Propos',
      contact: 'Contact',
      staff: 'Équipe',
      startProject: 'Démarrer un Projet',
    },
    hero: {
      badge: 'Portfolio Développeurs Officiel • Huzaif & Muhammad',
      headlinePart1: 'Nous concevons des applications web et solutions sur mesure',
      headlineHighlight: 'de A à Z.',
      tagline: 'Bienvenue sur notre portfolio officiel. Nous développons des applications web ultra-rapides, des tableaux de bord sur-mesure, des graphismes 3D et des automatisations.',
      ctaPrimary: 'Démarrer un Projet',
      ctaSecondary: 'Explorer le Portfolio',
      proofHappyClients: '+40 Projets Livrés',
      proofRating: 'Note de 4.9/5',
      proofCustomCode: '100% Code Sur-Mesure',
      proofUptime: 'Hébergement Cloud Haute Performance',
    },
    reviews: {
      sectionTitle: 'Recommandé par des Équipes Performantes',
      sectionSubtitle: 'Témoignages vérifiés de fondateurs ayant développé leurs solutions techniques avec nous.',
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
      title: 'Forfaits Développement Full-Stack & Automatisation',
      subtitle: 'Sélectionnez votre socle technique avec espace administrateur et hébergement inclus.',
      selectPlan: 'Choisir ce forfait',
      addonsTitle: 'Modules Complémentaires',
    },
    work: {
      badge: 'Notre Portfolio',
      title: 'Projets et Réalisations Clés',
      subtitle: 'Applications web modernes, portails de gestion et interfaces 3D réactives.',
    },
    staffModal: {
      warningTitle: 'Espace Réservé au Personnel',
      warningSubtitle: 'Attention : Cet espace est strictement réservé aux fondateurs et ingénieurs de Vayrox Development.',
      btnContinue: 'Je suis membre de l’équipe (Continuer)',
      btnGoBack: 'Je suis un client / visiteur (Retourner)',
    },
    contact: {
      badge: 'Contact Direct',
      title: 'Concevons Votre Prochain Projet',
      subtitle: 'Transmettez votre cahier des charges directement à Huzaif et Muhammad.',
      sendBtn: 'Envoyer la demande',
    },
  },
  de: {
    nav: {
      home: 'Startseite',
      services: 'Leistungen & Pakete',
      work: 'Portfolio',
      about: 'Über Uns',
      contact: 'Kontakt',
      staff: 'Mitarbeiter',
      startProject: 'Projekt Starten',
    },
    hero: {
      badge: 'Offizielles Entwickler-Portfolio • Huzaif & Muhammad',
      headlinePart1: 'Wir entwickeln maßgeschneiderte Web-Apps & Systeme',
      headlineHighlight: 'von Grund auf neu.',
      tagline: 'Willkommen in unserem offiziellen Entwickler-Portfolio. Wir bauen moderne Web-Applikationen, individuelle Admin-Dashboards, 3D-Grafiken und Business-Automatisierungen.',
      ctaPrimary: 'Projekt Starten',
      ctaSecondary: 'Portfolio & Pakete Entdecken',
      proofHappyClients: '40+ Abgeschlossene Projekte',
      proofRating: '4.9/5 Bewertung',
      proofCustomCode: '100% Maßgeschneiderter Code',
      proofUptime: 'High-Speed Cloud Hosting',
    },
    reviews: {
      sectionTitle: 'Bewährt bei Wachstumsstarken Unternehmen',
      sectionSubtitle: 'Echte Erfahrungsberichte von Gründern, die ihre digitalen Plattformen mit uns gebaut haben.',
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
      badge: 'Pakete & Preise',
      title: 'Full-Stack Entwicklungs- & Automatisierungs-Pakete',
      subtitle: 'Wählen Sie das passende Basis-Paket und optionale Erweiterungen inklusive Admin-Panel.',
      selectPlan: 'Dieses Paket Anfragen',
      addonsTitle: 'Wachstums- & Infrastruktur-Addons',
    },
    work: {
      badge: 'Unser Portfolio',
      title: 'Ausgewählte Projekte & Lösungen',
      subtitle: 'Blitzschnelle Plattformen, individuelle Kundenportale und moderne interaktive Webauftritte.',
    },
    staffModal: {
      warningTitle: 'Interner Mitarbeiterbereich',
      warningSubtitle: 'Hinweis: Dieser Bereich ist ausschließlich den Gründern (Huzaif & Muhammad) und Mitarbeitern von Vayrox Development vorbehalten.',
      btnContinue: 'Ich bin Mitarbeiter (Weiter)',
      btnGoBack: 'Ich bin Besucher / Kunde (Zurück)',
    },
    contact: {
      badge: 'Direkte Anfrage',
      title: 'Starten wir Ihr nächstes Projekt',
      subtitle: 'Senden Sie Ihre Anforderungen direkt an Huzaif und Muhammad.',
      sendBtn: 'Direkte Anfrage Absenden',
    },
  },
};
