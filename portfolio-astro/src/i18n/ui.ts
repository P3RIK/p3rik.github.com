// ── i18n configuration ────────────────────────────────────────────
export const languages = {
  en: 'EN',
  uk: 'UK',
  de: 'DE',
  nl: 'NL',
} as const;

export const defaultLang = 'en';
export type Lang = keyof typeof languages;

// ── Language-invariant data ───────────────────────────────────────
// Tags, dates, URLs and numbers never change between languages, so
// they live here once. Translated text is zipped in by index from `ui`.

export const skills = [
  'TypeScript', 'React', 'Next.js', 'Node.js',
  'AWS', 'Docker', 'PostgreSQL', 'Linux',
  'Git', 'CI/CD', 'REST APIs', 'Astro',
];

// Count-up stats — adjust the numbers to your real figures.
export const stats = [
  { value: 6, suffix: '+' },
  { value: 30, suffix: '+' },
  { value: 12, suffix: '' },
];

// Experience entries — PLACEHOLDER data; replace period/org/tags with real history.
export const experienceMeta = [
  { period: '2022 — Present', org: 'Freelance / Contract', tags: ['React', 'Node.js', 'AWS'] },
  { period: '2020 — 2022', org: 'Tech Studio', tags: ['TypeScript', 'Docker', 'PostgreSQL'] },
  { period: '2018 — 2020', org: 'Early-stage Startup', tags: ['JavaScript', 'Linux', 'Git'] },
];

// Projects — PLACEHOLDER; replace with real work (titles/urls/tags).
export const projectMeta = [
  { number: '01', tags: ['TypeScript', 'React', 'Node.js', 'PostgreSQL'], url: '#' },
  { number: '02', tags: ['Astro', 'D3.js', 'WebSockets', 'Redis'], url: '#' },
  { number: '03', tags: ['Rust', 'CLI', 'Linux', 'Docker'], url: '#' },
];

export const contactLinks = [
  { label: 'GitHub', handle: '@P3RIK', url: 'https://github.com/P3RIK' },
  { label: 'Email', handle: 'm.o.perepelytsia@gmail.com', url: 'mailto:m.o.perepelytsia@gmail.com' },
];

// ── Per-language UI strings ───────────────────────────────────────
// Arrays (paragraphs / roles / blurbs / project titles+descriptions /
// statLabels) MUST stay aligned in length & order with the *Meta arrays above.

interface Translation {
  meta: { title: string; description: string };
  nav: { about: string; experience: string; work: string; contact: string; toDark: string; toLight: string; langLabel: string };
  hero: { label: string; subtitle: string; cta: string; secondary: string };
  about: { label: string; titleLine1: string; titleLine2: string; paragraphs: string[]; skillsLabel: string; statLabels: string[] };
  experience: { label: string; title: string; roles: string[]; blurbs: string[] };
  projects: { label: string; title: string; titles: string[]; descriptions: string[] };
  contact: { label: string; titleLine1: string; titleLine2: string; footerPrefix: string };
}

export const ui: Record<Lang, Translation> = {
  en: {
    meta: {
      title: 'Maksym Perepelytsia — Full-Stack Developer & Cloud Engineer',
      description: 'Portfolio of Maksym Perepelytsia (P3RIK) — Full-Stack Developer specialising in web apps, AWS infrastructure, and AI integrations.',
    },
    nav: { about: 'About', experience: 'Experience', work: 'Work', contact: 'Contact', toDark: 'Switch to dark theme', toLight: 'Switch to light theme', langLabel: 'Language' },
    hero: { label: 'Full-Stack Developer & Cloud Engineer', subtitle: '> building digital experiences', cta: 'View Projects', secondary: 'Get in touch' },
    about: {
      label: 'About',
      titleLine1: 'Crafting digital',
      titleLine2: 'experiences.',
      paragraphs: [
        "Hi, I'm Maksym Perepelytsia (P3RIK) — a Full-Stack Developer who builds complete products from pixel-perfect UIs down to cloud infrastructure and AI integrations.",
        'I architect and ship full-stack web applications using modern JavaScript ecosystems, deploy and manage AWS infrastructure (EC2, S3, Lambda), and integrate AI/LLM capabilities into production systems.',
        "I care about performance, clean code, and systems that actually scale. When I'm not shipping features, I'm exploring generative art and leveling up my craft.",
      ],
      skillsLabel: 'Technologies',
      statLabels: ['Years experience', 'Projects shipped', 'Technologies'],
    },
    experience: {
      label: 'Experience',
      title: "Where I've worked.",
      roles: ['Full-Stack Developer', 'Software Engineer', 'Junior Developer'],
      blurbs: [
        'Building production web apps end-to-end — React/Next.js front-ends, Node APIs and AWS infrastructure for clients across industries.',
        'Shipped features across the stack, owned CI/CD pipelines, and integrated third-party and AI services into customer-facing products.',
        'Started my journey building internal tools and learning to ship clean, maintainable code in a fast-moving team.',
      ],
    },
    projects: {
      label: 'Work',
      title: 'Selected projects.',
      titles: ['Project Alpha', 'Project Beta', 'Project Gamma'],
      descriptions: [
        'A full-stack web application built with modern technologies, focusing on performance and developer experience.',
        'A real-time data visualization platform with interactive charts, live updates, and a clean interface.',
        'A systems-level CLI tool written in Rust, providing fast file processing and developer workflow automation.',
      ],
    },
    contact: { label: 'Contact', titleLine1: "Let's build", titleLine2: 'something.', footerPrefix: 'Built with' },
  },

  uk: {
    meta: {
      title: 'Максим Перепелиця — Full-Stack розробник і Cloud-інженер',
      description: 'Портфоліо Максима Перепелиці (P3RIK) — Full-Stack розробника, що спеціалізується на вебзастосунках, інфраструктурі AWS та інтеграціях зі ШІ.',
    },
    nav: { about: 'Про мене', experience: 'Досвід', work: 'Роботи', contact: 'Контакти', toDark: 'Перемкнути на темну тему', toLight: 'Перемкнути на світлу тему', langLabel: 'Мова' },
    hero: { label: 'Full-Stack розробник і Cloud-інженер', subtitle: '> створюю цифрові продукти', cta: 'Переглянути роботи', secondary: "Зв'язатися" },
    about: {
      label: 'Про мене',
      titleLine1: 'Створюю цифрові',
      titleLine2: 'продукти.',
      paragraphs: [
        'Привіт, я Максим Перепелиця (P3RIK) — Full-Stack розробник, який створює завершені продукти: від ідеальних інтерфейсів до хмарної інфраструктури та інтеграцій зі ШІ.',
        'Я проєктую та запускаю повноцінні вебзастосунки на сучасних JavaScript-екосистемах, розгортаю й адмініструю інфраструктуру AWS (EC2, S3, Lambda) та інтегрую можливості ШІ/LLM у продакшн-системи.',
        'Мені важливі продуктивність, чистий код і системи, що справді масштабуються. Коли не пишу нові фічі — досліджую генеративне мистецтво й удосконалюю майстерність.',
      ],
      skillsLabel: 'Технології',
      statLabels: ['Років досвіду', 'Запущених проєктів', 'Технологій'],
    },
    experience: {
      label: 'Досвід',
      title: 'Де я працював.',
      roles: ['Full-Stack розробник', 'Інженер-програміст', 'Junior-розробник'],
      blurbs: [
        'Розробляю продакшн-застосунки під ключ — фронтенд на React/Next.js, API на Node та інфраструктуру AWS для клієнтів із різних галузей.',
        'Випускав фічі по всьому стеку, відповідав за CI/CD-конвеєри та інтегрував сторонні й ШІ-сервіси у продукти для користувачів.',
        'Розпочав шлях зі створення внутрішніх інструментів, навчаючись писати чистий і підтримуваний код у динамічній команді.',
      ],
    },
    projects: {
      label: 'Роботи',
      title: 'Вибрані проєкти.',
      titles: ['Проєкт Alpha', 'Проєкт Beta', 'Проєкт Gamma'],
      descriptions: [
        'Повноцінний вебзастосунок на сучасних технологіях з акцентом на продуктивність і зручність для розробників.',
        'Платформа візуалізації даних у реальному часі з інтерактивними графіками, живими оновленнями та лаконічним інтерфейсом.',
        'Системна CLI-утиліта на Rust для швидкої обробки файлів та автоматизації робочих процесів розробника.',
      ],
    },
    contact: { label: 'Контакти', titleLine1: 'Створімо', titleLine2: 'щось разом.', footerPrefix: 'Зроблено за допомогою' },
  },

  de: {
    meta: {
      title: 'Maksym Perepelytsia — Full-Stack-Entwickler & Cloud-Engineer',
      description: 'Portfolio von Maksym Perepelytsia (P3RIK) — Full-Stack-Entwickler mit Schwerpunkt auf Web-Apps, AWS-Infrastruktur und KI-Integrationen.',
    },
    nav: { about: 'Über mich', experience: 'Erfahrung', work: 'Arbeiten', contact: 'Kontakt', toDark: 'Zum dunklen Theme wechseln', toLight: 'Zum hellen Theme wechseln', langLabel: 'Sprache' },
    hero: { label: 'Full-Stack-Entwickler & Cloud-Engineer', subtitle: '> ich baue digitale Erlebnisse', cta: 'Projekte ansehen', secondary: 'Kontakt aufnehmen' },
    about: {
      label: 'Über mich',
      titleLine1: 'Digitale Erlebnisse',
      titleLine2: 'gestalten.',
      paragraphs: [
        'Hi, ich bin Maksym Perepelytsia (P3RIK) — ein Full-Stack-Entwickler, der komplette Produkte baut: von pixelgenauen UIs bis hin zu Cloud-Infrastruktur und KI-Integrationen.',
        'Ich konzipiere und veröffentliche Full-Stack-Webanwendungen mit modernen JavaScript-Ökosystemen, betreibe AWS-Infrastruktur (EC2, S3, Lambda) und integriere KI-/LLM-Funktionen in Produktivsysteme.',
        'Mir sind Performance, sauberer Code und Systeme wichtig, die wirklich skalieren. Wenn ich keine Features baue, erkunde ich generative Kunst und verfeinere mein Handwerk.',
      ],
      skillsLabel: 'Technologien',
      statLabels: ['Jahre Erfahrung', 'Projekte umgesetzt', 'Technologien'],
    },
    experience: {
      label: 'Erfahrung',
      title: 'Wo ich gearbeitet habe.',
      roles: ['Full-Stack-Entwickler', 'Software-Ingenieur', 'Junior-Entwickler'],
      blurbs: [
        'Entwicklung von Produktiv-Web-Apps von A bis Z — React/Next.js-Frontends, Node-APIs und AWS-Infrastruktur für Kunden verschiedener Branchen.',
        'Features über den gesamten Stack ausgeliefert, CI/CD-Pipelines verantwortet sowie Drittanbieter- und KI-Dienste in kundennahe Produkte integriert.',
        'Den Einstieg mit dem Bau interner Tools gefunden und gelernt, in einem schnelllebigen Team sauberen, wartbaren Code zu liefern.',
      ],
    },
    projects: {
      label: 'Arbeiten',
      title: 'Ausgewählte Projekte.',
      titles: ['Projekt Alpha', 'Projekt Beta', 'Projekt Gamma'],
      descriptions: [
        'Eine Full-Stack-Webanwendung mit modernen Technologien, fokussiert auf Performance und Developer Experience.',
        'Eine Echtzeit-Datenvisualisierungsplattform mit interaktiven Diagrammen, Live-Updates und einer klaren Oberfläche.',
        'Ein systemnahes CLI-Tool in Rust für schnelle Dateiverarbeitung und Automatisierung von Entwickler-Workflows.',
      ],
    },
    contact: { label: 'Kontakt', titleLine1: 'Lass uns etwas', titleLine2: 'bauen.', footerPrefix: 'Erstellt mit' },
  },

  nl: {
    meta: {
      title: 'Maksym Perepelytsia — Full-Stack Developer & Cloud Engineer',
      description: 'Portfolio van Maksym Perepelytsia (P3RIK) — Full-Stack Developer gespecialiseerd in webapps, AWS-infrastructuur en AI-integraties.',
    },
    nav: { about: 'Over mij', experience: 'Ervaring', work: 'Werk', contact: 'Contact', toDark: 'Schakel naar donker thema', toLight: 'Schakel naar licht thema', langLabel: 'Taal' },
    hero: { label: 'Full-Stack Developer & Cloud Engineer', subtitle: '> digitale ervaringen bouwen', cta: 'Bekijk projecten', secondary: 'Neem contact op' },
    about: {
      label: 'Over mij',
      titleLine1: 'Digitale ervaringen',
      titleLine2: 'maken.',
      paragraphs: [
        'Hoi, ik ben Maksym Perepelytsia (P3RIK) — een Full-Stack Developer die complete producten bouwt, van pixelperfecte UIs tot cloudinfrastructuur en AI-integraties.',
        'Ik ontwerp en lever full-stack webapplicaties met moderne JavaScript-ecosystemen, beheer AWS-infrastructuur (EC2, S3, Lambda) en integreer AI-/LLM-functionaliteit in productiesystemen.',
        'Ik geef om performance, schone code en systemen die echt schalen. Als ik geen features bouw, verken ik generatieve kunst en verfijn ik mijn vak.',
      ],
      skillsLabel: 'Technologieën',
      statLabels: ['Jaar ervaring', 'Projecten opgeleverd', 'Technologieën'],
    },
    experience: {
      label: 'Ervaring',
      title: 'Waar ik heb gewerkt.',
      roles: ['Full-Stack Developer', 'Software Engineer', 'Junior Developer'],
      blurbs: [
        'Productie-webapps van begin tot eind bouwen — React/Next.js-frontends, Node-APIs en AWS-infrastructuur voor klanten in diverse sectoren.',
        'Features over de hele stack opgeleverd, CI/CD-pipelines beheerd en externe en AI-diensten geïntegreerd in klantgerichte producten.',
        'Mijn reis begonnen met het bouwen van interne tools en geleerd om schone, onderhoudbare code te leveren in een snel team.',
      ],
    },
    projects: {
      label: 'Werk',
      title: 'Geselecteerde projecten.',
      titles: ['Project Alpha', 'Project Beta', 'Project Gamma'],
      descriptions: [
        'Een full-stack webapplicatie gebouwd met moderne technologieën, gericht op performance en developer experience.',
        'Een realtime datavisualisatieplatform met interactieve grafieken, live-updates en een strakke interface.',
        'Een CLI-tool op systeemniveau in Rust voor snelle bestandsverwerking en automatisering van developer-workflows.',
      ],
    },
    contact: { label: 'Contact', titleLine1: 'Laten we iets', titleLine2: 'bouwen.', footerPrefix: 'Gebouwd met' },
  },
};
