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
// Tags, periods, URLs and numbers never change between languages.
// Translated text is zipped in by index from `ui`.

// Technologies grouped by proficiency. Group labels live in `about.skillGroupLabels`.
export const skillGroups = [
  { key: 'core', tech: ['PHP', 'Laravel', 'Livewire', 'Vue.js', 'AWS', 'Grafana', 'CircleCI'] },
  { key: 'also', tech: ['Go', 'C# (Unity)', 'Kotlin', 'Python', 'Docker', 'Linux', 'Git'] },
  { key: 'aiml', tech: ['vLLM', 'RAG', 'Open-weight LLMs', 'Embeddings'] },
];

// Count-up stats — adjust the numbers to your real figures.
export const stats = [
  { value: 3, suffix: '+' },
  { value: 3, suffix: '' },
  { value: 15, suffix: '+' },
];

// Services — translated title/desc come from `services.items` (aligned by index).
export const serviceMeta = [
  { key: 'web', tags: ['Laravel', 'Livewire', 'Vue.js'] },
  { key: 'cloud', tags: ['AWS', 'CircleCI', 'Grafana'] },
  { key: 'ai', tags: ['RAG', 'vLLM', 'LLMs'] },
];

// Work experience (roles/blurbs translated, aligned by index).
export const experienceMeta = [
  { period: '2023 — Present', org: 'Populytics B.V.', place: 'Netherlands · remote', tags: ['PHP', 'Laravel', 'Vue.js', 'AWS'] },
  { period: 'Apr — Jun 2026', org: 'MedienFabrik Graz', place: 'Graz, AT', tags: ['Python', 'RAG', 'vLLM', 'Docker'] },
];

// Education (degrees/blurbs translated, aligned by index).
export const educationMeta = [
  { period: 'Oct 2021 — Present', org: 'FH JOANNEUM', place: 'Graz, AT', tags: ['Business Informatics IMA'] },
];

// Projects (titles/descriptions translated, aligned by index).
export const projectMeta = [
  { number: '01', tags: ['Laravel', 'Livewire', 'Vue.js', 'AWS'], url: 'https://populytics.nl' },
  // MFG Orakel is only reachable on the internal network — no public link.
  { number: '02', tags: ['RAG', 'vLLM', 'Docker', 'LDAP/Azure'], url: null },
  { number: '03', tags: ['vLLM', 'RAG', 'Python', 'Open-weight LLMs'], url: 'https://github.com/P3RIK/bac-opsrc-llm-ima23' },
];

export const contactLinks = [
  { label: 'GitHub', handle: '@P3RIK', url: 'https://github.com/P3RIK' },
  { label: 'Email', handle: 'm.o.perepelytsia@gmail.com', url: 'mailto:m.o.perepelytsia@gmail.com' },
];

// ── Per-language UI strings ───────────────────────────────────────
// Arrays MUST stay aligned in length & order with the *Meta arrays above.

interface Translation {
  meta: { title: string; description: string };
  nav: { about: string; services: string; experience: string; education: string; work: string; contact: string; toDark: string; toLight: string; langLabel: string };
  hero: { label: string; subtitle: string; cta: string; secondary: string };
  about: { label: string; titleLine1: string; titleLine2: string; paragraphs: string[]; skillsLabel: string; skillGroupLabels: string[]; statLabels: string[] };
  services: { label: string; title: string; items: { title: string; desc: string }[] };
  experience: { label: string; title: string; roles: string[]; blurbs: string[] };
  education: { label: string; title: string; degrees: string[]; blurbs: string[] };
  projects: { label: string; title: string; titles: string[]; descriptions: string[] };
  contact: { label: string; titleLine1: string; titleLine2: string; footerPrefix: string };
}

export const ui: Record<Lang, Translation> = {
  en: {
    meta: {
      title: 'Maksym Perepelytsia — Full-Stack Developer',
      description: 'Portfolio of Maksym Perepelytsia (P3RIK) — Full-Stack Developer (PHP/Laravel/Vue, AWS) and Business Informatics student, building web apps and local AI/RAG systems.',
    },
    nav: { about: 'About', services: 'Services', experience: 'Experience', education: 'Education', work: 'Work', contact: 'Contact', toDark: 'Switch to dark theme', toLight: 'Switch to light theme', langLabel: 'Language' },
    hero: { label: 'Full-Stack Developer & Business Informatics', subtitle: '> shipping code that ships value', cta: 'View Projects', secondary: 'Get in touch' },
    about: {
      label: 'About',
      titleLine1: 'Crafting digital',
      titleLine2: 'experiences.',
      paragraphs: [
        "Hi, I'm Maksym Perepelytsia (P3RIK) — a full-stack developer and Business Informatics student at FH JOANNEUM in Graz.",
        'I build production web applications at Populytics (Netherlands) with PHP, Laravel, Livewire and Vue.js, deployed and monitored on AWS with CircleCI and Grafana.',
        "I'm fascinated by local, open-weight AI — I deploy LLMs on consumer hardware and build self-hosted RAG systems. I care about performance, clean code, and systems that actually scale.",
      ],
      skillsLabel: 'Technologies',
      skillGroupLabels: ['Core stack', 'Also worked with', 'AI & ML'],
      statLabels: ['Years building', 'Featured projects', 'Technologies'],
    },
    services: {
      label: 'Services',
      title: 'What I do.',
      items: [
        { title: 'Full-Stack Web Development', desc: 'End-to-end web apps with Laravel, Livewire and Vue.js — from database and APIs to polished, reactive interfaces.' },
        { title: 'Cloud & DevOps', desc: 'AWS infrastructure, CI/CD pipelines on CircleCI, and observability with Grafana dashboards and alerting.' },
        { title: 'AI / LLM Integration', desc: 'Retrieval-augmented generation and self-hosted, open-weight LLMs running on local hardware — privacy-first AI.' },
      ],
    },
    experience: {
      label: 'Experience',
      title: 'Where I work.',
      roles: ['Full-Stack Developer', 'Internship — AI / RAG'],
      blurbs: [
        'Building and shipping the Wevaluate platform end-to-end — Laravel, Livewire and Vue.js on AWS, with CircleCI pipelines and Grafana monitoring.',
        'Mandatory internship: built Orakel, a self-hosted offline RAG system for internal documentation running open-weight LLMs locally.',
      ],
    },
    education: {
      label: 'Education',
      title: 'Where I study.',
      degrees: ['BSc Business Informatics (IMA)'],
      blurbs: [
        'Studying Business Informatics at FH JOANNEUM in Graz. I came in already writing small Python scripts for fun, and have been deepening full-stack and cloud engineering since.',
      ],
    },
    projects: {
      label: 'Work',
      title: 'Selected projects.',
      titles: ['Wevaluate', 'MFG Orakel', 'Bachelor Thesis — Local LLMs'],
      descriptions: [
        'Full-stack evaluation and analytics platform built at Populytics with Laravel, Livewire and Vue.js, deployed on AWS.',
        'Self-hosted, offline RAG for manufacturing documentation: open-weight LLM via vLLM, ~240 MB of docs ingested, Azure/LDAP auth, fully Dockerized.',
        'Deploying local open-weight LLMs on university consumer hardware with vLLM, paired with a local retrieval-augmented generation pipeline.',
      ],
    },
    contact: { label: 'Contact', titleLine1: "Let's build", titleLine2: 'something.', footerPrefix: 'Built with' },
  },

  uk: {
    meta: {
      title: 'Максим Перепелиця — Full-Stack розробник',
      description: 'Портфоліо Максима Перепелиці (P3RIK) — Full-Stack розробника (PHP/Laravel/Vue, AWS) та студента бізнес-інформатики, який створює вебзастосунки й локальні AI/RAG-системи.',
    },
    nav: { about: 'Про мене', services: 'Послуги', experience: 'Досвід', education: 'Освіта', work: 'Роботи', contact: 'Контакти', toDark: 'Перемкнути на темну тему', toLight: 'Перемкнути на світлу тему', langLabel: 'Мова' },
    hero: { label: 'Full-Stack розробник і бізнес-інформатика', subtitle: '> код, що дає результат', cta: 'Переглянути роботи', secondary: "Зв'язатися" },
    about: {
      label: 'Про мене',
      titleLine1: 'Створюю цифрові',
      titleLine2: 'продукти.',
      paragraphs: [
        'Привіт, я Максим Перепелиця (P3RIK) — full-stack розробник і студент бізнес-інформатики у FH JOANNEUM (Грац).',
        'Я створюю продакшн-вебзастосунки в Populytics (Нідерланди) на PHP, Laravel, Livewire та Vue.js, які розгортаю й моніторю в AWS за допомогою CircleCI та Grafana.',
        'Мене захоплює локальний AI з відкритими вагами — розгортаю LLM на споживчому залізі та будую власні RAG-системи. Ціную продуктивність, чистий код і системи, що справді масштабуються.',
      ],
      skillsLabel: 'Технології',
      skillGroupLabels: ['Основний стек', 'Також працював із', 'AI та ML'],
      statLabels: ['Років у розробці', 'Ключових проєктів', 'Технологій'],
    },
    services: {
      label: 'Послуги',
      title: 'Чим я займаюся.',
      items: [
        { title: 'Full-Stack веброзробка', desc: 'Вебзастосунки під ключ на Laravel, Livewire та Vue.js — від бази даних і API до відшліфованих реактивних інтерфейсів.' },
        { title: 'Хмара та DevOps', desc: 'Інфраструктура AWS, CI/CD-конвеєри на CircleCI і спостережуваність через дашборди й сповіщення Grafana.' },
        { title: 'Інтеграція AI / LLM', desc: 'Retrieval-augmented generation і власні LLM з відкритими вагами на локальному залізі — AI із пріоритетом приватності.' },
      ],
    },
    experience: {
      label: 'Досвід',
      title: 'Де я працюю.',
      roles: ['Full-Stack розробник', 'Стажування — AI / RAG'],
      blurbs: [
        'Розробляю й випускаю платформу Wevaluate під ключ — Laravel, Livewire та Vue.js в AWS, з конвеєрами CircleCI та моніторингом Grafana.',
        'Обовʼязкове стажування: побудував Orakel — власну офлайн RAG-систему для внутрішньої документації з локальними LLM на відкритих вагах.',
      ],
    },
    education: {
      label: 'Освіта',
      title: 'Де я навчаюся.',
      degrees: ['Бакалавр бізнес-інформатики (IMA)'],
      blurbs: [
        'Навчаюся за спеціальністю «Бізнес-інформатика» у FH JOANNEUM (Грац). Прийшов туди вже пишучи прості Python-скрипти для себе, відтоді поглиблюю full-stack та хмарну інженерію.',
      ],
    },
    projects: {
      label: 'Роботи',
      title: 'Вибрані проєкти.',
      titles: ['Wevaluate', 'MFG Orakel', 'Бакалаврська — локальні LLM'],
      descriptions: [
        'Full-stack платформа оцінювання й аналітики, створена в Populytics на Laravel, Livewire та Vue.js і розгорнута в AWS.',
        'Власна офлайн RAG-система для виробничої документації: LLM з відкритими вагами через vLLM, ~240 МБ документів, автентифікація Azure/LDAP, повністю в Docker.',
        'Розгортання локальних LLM з відкритими вагами на споживчому залізі університету за допомогою vLLM у парі з локальним RAG-конвеєром.',
      ],
    },
    contact: { label: 'Контакти', titleLine1: 'Створімо', titleLine2: 'щось разом.', footerPrefix: 'Зроблено за допомогою' },
  },

  de: {
    meta: {
      title: 'Maksym Perepelytsia — Full-Stack-Entwickler',
      description: 'Portfolio von Maksym Perepelytsia (P3RIK) — Full-Stack-Entwickler (PHP/Laravel/Vue, AWS) und Wirtschaftsinformatik-Student, der Web-Apps und lokale AI/RAG-Systeme baut.',
    },
    nav: { about: 'Über mich', services: 'Leistungen', experience: 'Erfahrung', education: 'Ausbildung', work: 'Arbeiten', contact: 'Kontakt', toDark: 'Zum dunklen Theme wechseln', toLight: 'Zum hellen Theme wechseln', langLabel: 'Sprache' },
    hero: { label: 'Full-Stack-Entwickler & Wirtschaftsinformatik', subtitle: '> Code, der Mehrwert schafft', cta: 'Projekte ansehen', secondary: 'Kontakt aufnehmen' },
    about: {
      label: 'Über mich',
      titleLine1: 'Digitale Erlebnisse',
      titleLine2: 'gestalten.',
      paragraphs: [
        'Hi, ich bin Maksym Perepelytsia (P3RIK) — Full-Stack-Entwickler und Wirtschaftsinformatik-Student an der FH JOANNEUM in Graz.',
        'Bei Populytics (Niederlande) baue ich Produktiv-Web-Apps mit PHP, Laravel, Livewire und Vue.js, die ich auf AWS mit CircleCI und Grafana deploye und überwache.',
        'Lokale, open-weight KI fasziniert mich — ich betreibe LLMs auf Consumer-Hardware und baue selbst gehostete RAG-Systeme. Mir sind Performance, sauberer Code und skalierbare Systeme wichtig.',
      ],
      skillsLabel: 'Technologien',
      skillGroupLabels: ['Kern-Stack', 'Außerdem genutzt', 'KI & ML'],
      statLabels: ['Jahre Entwicklung', 'Ausgewählte Projekte', 'Technologien'],
    },
    services: {
      label: 'Leistungen',
      title: 'Was ich mache.',
      items: [
        { title: 'Full-Stack-Webentwicklung', desc: 'Web-Apps von A bis Z mit Laravel, Livewire und Vue.js — von Datenbank und APIs bis zu ausgefeilten, reaktiven Oberflächen.' },
        { title: 'Cloud & DevOps', desc: 'AWS-Infrastruktur, CI/CD-Pipelines mit CircleCI und Observability über Grafana-Dashboards und Alerting.' },
        { title: 'KI- / LLM-Integration', desc: 'Retrieval-Augmented Generation und selbst gehostete open-weight LLMs auf lokaler Hardware — datenschutzfreundliche KI.' },
      ],
    },
    experience: {
      label: 'Erfahrung',
      title: 'Wo ich arbeite.',
      roles: ['Full-Stack-Entwickler', 'Praktikum — KI / RAG'],
      blurbs: [
        'Entwicklung und Auslieferung der Wevaluate-Plattform von A bis Z — Laravel, Livewire und Vue.js auf AWS, mit CircleCI-Pipelines und Grafana-Monitoring.',
        'Pflichtpraktikum: Orakel gebaut, ein selbst gehostetes Offline-RAG-System für interne Dokumentation mit lokal laufenden open-weight LLMs.',
      ],
    },
    education: {
      label: 'Ausbildung',
      title: 'Wo ich studiere.',
      degrees: ['BSc Wirtschaftsinformatik (IMA)'],
      blurbs: [
        'Ich studiere Wirtschaftsinformatik an der FH JOANNEUM in Graz. Ich kam bereits mit kleinen Python-Skripten als Hobby an und vertiefe seitdem Full-Stack- und Cloud-Engineering.',
      ],
    },
    projects: {
      label: 'Arbeiten',
      title: 'Ausgewählte Projekte.',
      titles: ['Wevaluate', 'MFG Orakel', 'Bachelorarbeit — lokale LLMs'],
      descriptions: [
        'Full-Stack-Plattform für Evaluation und Analytik, bei Populytics mit Laravel, Livewire und Vue.js gebaut und auf AWS deployed.',
        'Selbst gehostetes Offline-RAG für Fertigungsdokumentation: open-weight LLM via vLLM, ~240 MB Dokumente, Azure/LDAP-Auth, vollständig dockerisiert.',
        'Lokale open-weight LLMs auf Consumer-Hardware der Hochschule mit vLLM betreiben, kombiniert mit einer lokalen Retrieval-Augmented-Generation-Pipeline.',
      ],
    },
    contact: { label: 'Kontakt', titleLine1: 'Lass uns etwas', titleLine2: 'bauen.', footerPrefix: 'Erstellt mit' },
  },

  nl: {
    meta: {
      title: 'Maksym Perepelytsia — Full-Stack Developer',
      description: 'Portfolio van Maksym Perepelytsia (P3RIK) — Full-Stack Developer (PHP/Laravel/Vue, AWS) en student Bedrijfsinformatica, die webapps en lokale AI/RAG-systemen bouwt.',
    },
    nav: { about: 'Over mij', services: 'Diensten', experience: 'Ervaring', education: 'Opleiding', work: 'Werk', contact: 'Contact', toDark: 'Schakel naar donker thema', toLight: 'Schakel naar licht thema', langLabel: 'Taal' },
    hero: { label: 'Full-Stack Developer & Bedrijfsinformatica', subtitle: '> code die resultaat oplevert', cta: 'Bekijk projecten', secondary: 'Neem contact op' },
    about: {
      label: 'Over mij',
      titleLine1: 'Digitale ervaringen',
      titleLine2: 'maken.',
      paragraphs: [
        'Hoi, ik ben Maksym Perepelytsia (P3RIK) — full-stack developer en student Bedrijfsinformatica aan de FH JOANNEUM in Graz.',
        'Bij Populytics (Nederland) bouw ik productie-webapps met PHP, Laravel, Livewire en Vue.js, die ik op AWS deploy en monitor met CircleCI en Grafana.',
        'Lokale, open-weight AI fascineert me — ik draai LLMs op consumentenhardware en bouw zelf-gehoste RAG-systemen. Ik geef om performance, schone code en systemen die echt schalen.',
      ],
      skillsLabel: 'Technologieën',
      skillGroupLabels: ['Kern-stack', 'Ook mee gewerkt', 'AI & ML'],
      statLabels: ['Jaar bouwen', 'Uitgelichte projecten', 'Technologieën'],
    },
    services: {
      label: 'Diensten',
      title: 'Wat ik doe.',
      items: [
        { title: 'Full-Stack Webontwikkeling', desc: 'Webapps van begin tot eind met Laravel, Livewire en Vue.js — van database en APIs tot verfijnde, reactieve interfaces.' },
        { title: 'Cloud & DevOps', desc: 'AWS-infrastructuur, CI/CD-pipelines op CircleCI en observability via Grafana-dashboards en alerting.' },
        { title: 'AI- / LLM-integratie', desc: 'Retrieval-augmented generation en zelf-gehoste open-weight LLMs op lokale hardware — privacyvriendelijke AI.' },
      ],
    },
    experience: {
      label: 'Ervaring',
      title: 'Waar ik werk.',
      roles: ['Full-Stack Developer', 'Stage — AI / RAG'],
      blurbs: [
        'De Wevaluate-platform van begin tot eind bouwen en opleveren — Laravel, Livewire en Vue.js op AWS, met CircleCI-pipelines en Grafana-monitoring.',
        'Verplichte stage: Orakel gebouwd, een zelf-gehost offline RAG-systeem voor interne documentatie met lokaal draaiende open-weight LLMs.',
      ],
    },
    education: {
      label: 'Opleiding',
      title: 'Waar ik studeer.',
      degrees: ['BSc Bedrijfsinformatica (IMA)'],
      blurbs: [
        'Ik studeer Bedrijfsinformatica aan de FH JOANNEUM in Graz. Ik kwam binnen terwijl ik al kleine Python-scripts voor de lol schreef, en verdiep me sindsdien in full-stack- en cloud-engineering.',
      ],
    },
    projects: {
      label: 'Werk',
      title: 'Geselecteerde projecten.',
      titles: ['Wevaluate', 'MFG Orakel', 'Bachelorscriptie — lokale LLMs'],
      descriptions: [
        'Full-stack evaluatie- en analyseplatform gebouwd bij Populytics met Laravel, Livewire en Vue.js, gedeployed op AWS.',
        'Zelf-gehost offline RAG voor productiedocumentatie: open-weight LLM via vLLM, ~240 MB aan documenten, Azure/LDAP-auth, volledig gedockeriseerd.',
        'Lokale open-weight LLMs draaien op consumentenhardware van de hogeschool met vLLM, gecombineerd met een lokale retrieval-augmented-generation-pipeline.',
      ],
    },
    contact: { label: 'Contact', titleLine1: 'Laten we iets', titleLine2: 'bouwen.', footerPrefix: 'Gebouwd met' },
  },
};
