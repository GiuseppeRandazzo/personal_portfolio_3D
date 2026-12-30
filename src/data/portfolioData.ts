export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: 'all' | '3d' | 'fullstack' | 'apps';
  categoryLabel: string;
  tags: string[];
  metrics: string;
  demoUrl?: string;
  githubUrl?: string;
  featured?: boolean;
}

export interface SkillCategory {
  category: string;
  description: string;
  skills: {
    name: string;
    level: string;
    description: string;
    highlight?: boolean;
  }[];
}

export const PERSONAL_INFO = {
  name: 'Giuseppe Randazzo',
  role: 'Full-Stack Developer',
  focus: 'Next.js • 3D WebGL • AI Engineering & Comunicazione Vocale',
  tagline: 'Codice che parla. Parola che connette.',
  location: 'Palermo, Sicilia (Italia)',
  availability: 'Disponibile per opportunità Full-Remote & Ibride',
  email: 'giusepperandazzo1104@gmail.com',
  github: 'https://github.com/GiuseppeRandazzo',
  linkedin: 'https://linkedin.com/in/randazzo-giuseppe',
  bioShort:
    'Sviluppatore Full-Stack specializzato nell’ecosistema React/Next.js e WebGL 3D, con un solido background professionale in dizione, doppiaggio e comunicazione verbale. Unisco precisione ingegneristica e capacità espressiva per creare prodotti web memorabili, accessibili e orientati alle persone.',
  bioDetailed: {
    engineering:
      'Progetto e sviluppo applicazioni web scalabili con Next.js 14+ (App Router), TypeScript e Tailwind CSS. Integro ambienti 3D interattivi a 60 FPS con React Three Fiber e Three.js, uniti ad architetture serverless, database Supabase e modelli di intelligenza artificiale di ultima generazione tramite Google Gemini AI e LLM.',
    communication:
      'Il mio percorso formativo e professionale in dizione, modulazione vocale e doppiaggio rappresenta un moltiplicatore strategico: facilita la comunicazione empatica con stakeholder e recruiter, velocizza i processi di code review e allineamento nei team cross-funzionali, e garantisce presentazioni tecniche coinvolgenti e prive di ambiguità.',
  },
};

export const PROJECTS: Project[] = [
  {
    id: 'wild-sicily-3d',
    title: 'Wild Sicily 3D',
    tagline: 'Esperienza web 3D interattiva dedicata al trekking e ai boschi della Sicilia',
    description:
      'Piattaforma web 3D immersiva per l’escursionismo e il turismo lento: offre una panoramica interattiva di sentieri e percorsi boschivi siciliani con scene tridimensionali in React Three Fiber e post-processing, ottimizzata per desktop e mobile.',
    category: '3d',
    categoryLabel: '3D & WebGL',
    tags: ['Next.js', 'TypeScript', 'React Three Fiber', 'Three.js', 'Postprocessing', 'Vercel'],
    metrics: 'Live 3D Demo',
    demoUrl: 'https://wild-sicily-3d.vercel.app/',
    githubUrl: 'https://github.com/GiuseppeRandazzo/sito-trekking-boschi',
    featured: true,
  },
  {
    id: 'trailsync-ride',
    title: 'TrailSync Ride',
    tagline: 'Sistema Full-Stack e mobile per tour ciclistici auto-guidati',
    description:
      'Backend Django REST per parsing di tracce GPX, calcolo altimetrico e generazione tappe/guida via AI. Include app mobile React Native per attivazione prenotazione, mappa interattiva e contenuti geolocalizzati lungo il tragitto.',
    category: 'fullstack',
    categoryLabel: 'Full-Stack & AI',
    tags: ['Python', 'Django REST', 'React Native', 'AI', 'GPX / Mappe'],
    metrics: 'Full-Stack + Mobile',
    githubUrl: 'https://github.com/GiuseppeRandazzo/TrailSync_Ride',
  },
  {
    id: 'casting-board',
    title: 'Casting Board',
    tagline: 'Piattaforma web di casting teatrale per registi, attori e doppiatori',
    description:
      'Applicazione Full-Stack che connette compagnie teatrali e registi con artisti e doppiatori. Gestisce annunci, candidature, autenticazione JWT, upload media e profili professionali su Supabase ed Express.',
    category: 'fullstack',
    categoryLabel: 'Full-Stack & AI',
    tags: ['TypeScript', 'Node.js', 'Express', 'Supabase', 'JWT', 'SCSS'],
    metrics: 'Full-Stack Spettacolo',
    githubUrl: 'https://github.com/GiuseppeRandazzo/Casting_Board',
  },
  {
    id: 'vocal-timer',
    title: 'Vocal Timer',
    tagline: 'Tool web dedicato ad attori, doppiatori e public speaking',
    description:
      'Applicazione pensata per la gestione di sessioni di riscaldamento vocale, esercizi di dizione e studio di testi teatrali. Unisce state management reattivo con Zustand e interfaccia essenziale e rapida.',
    category: 'apps',
    categoryLabel: 'Voce & Teatro',
    tags: ['React', 'TypeScript', 'Vite', 'Zustand', 'Tailwind CSS'],
    metrics: 'Tool Voce & Dizione',
    githubUrl: 'https://github.com/GiuseppeRandazzo/Vocal_Timer',
  },
  {
    id: 'il-teatro-nella-tua-citta',
    title: 'Il Teatro nella Tua Città',
    tagline: 'Web app Angular per scoprire gli spettacoli teatrali in scena',
    description:
      'Applicazione completa sviluppata in Angular per tenere traccia degli spettacoli teatrali nella propria città. Architettura a componenti modulari, routing, programmazione reattiva con RxJS e stili in SCSS.',
    category: 'apps',
    categoryLabel: 'Voce & Teatro',
    tags: ['Angular', 'TypeScript', 'RxJS', 'SCSS'],
    metrics: 'Live su GitHub Pages',
    demoUrl: 'https://giusepperandazzo.github.io/Il_teatro_nella_tua_citta/',
    githubUrl: 'https://github.com/GiuseppeRandazzo/Il_teatro_nella_tua_citta',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: 'Frontend & 3D WebGL',
    description: 'Interfacce reattive, moderne e mondi tridimensionali a 60fps.',
    skills: [
      { name: 'Next.js 14+ (App Router)', level: 'Avanzato', description: 'Server Components, Streaming, API Routes', highlight: true },
      { name: 'React, TypeScript & JS (ES6+)', level: 'Avanzato', description: 'Custom hooks, type safety rigoroso, performance', highlight: true },
      { name: 'React Three Fiber & Three.js', level: 'Intermedio/Avanzato', description: 'Scene 3D, luci PBR, animazioni e post-processing', highlight: true },
      { name: 'Tailwind CSS, SCSS / Sass & Framer Motion', level: 'Avanzato', description: 'Design system moderni, microinterazioni e 3D Tilt' },
      { name: 'Angular & RxJS', level: 'Intermedio', description: 'Componenti modulari, routing, flussi reattivi' },
      { name: 'HTML5, CSS3 & Accessibilità WCAG / PA', level: 'Esperto', description: 'Semantica, inclusività digitale, Core Web Vitals', highlight: true },
    ],
  },
  {
    category: 'Backend, Database & Cloud',
    description: 'Architetture robuste, API REST/GraphQL e persistenza dati.',
    skills: [
      { name: 'Python & Django REST Framework', level: 'Avanzato', description: 'API backend, parsing GPX, logiche server-side', highlight: true },
      { name: 'Supabase & PostgreSQL', level: 'Avanzato', description: 'Row Level Security, triggers, indici, SQL', highlight: true },
      { name: 'Node.js, Express & GraphQL', level: 'Avanzato', description: 'REST APIs, schemi GraphQL, autenticazione JWT', highlight: true },
      { name: 'MySQL & Database Relazionali', level: 'Intermedio/Avanzato', description: 'Modellazione dati, query SQL e relazioni' },
      { name: 'Vercel, Git & CI/CD', level: 'Avanzato', description: 'Deploy automatico, serverless, GitFlow' },
    ],
  },
  {
    category: 'AI, Mobile & Next-Gen',
    description: 'Integrazione LLM, app mobile e flussi intelligenti.',
    skills: [
      { name: 'Google Gemini AI & LLM APIs', level: 'Avanzato', description: 'Inferenza rapida lato server e fallback multi-provider', highlight: true },
      { name: 'Prompt Engineering & System Personas', level: 'Avanzato', description: 'Ottimizzazione istruzioni, guardrails' },
      { name: 'React Native & Mappe Geolocalizzate', level: 'Intermedio', description: 'App mobile cross-platform e percorsi GPS', highlight: true },
      { name: 'RAG & Vector Embeddings', level: 'Intermedio', description: 'Connessione tra LLM e basi di conoscenza private' },
    ],
  },
  {
    category: 'Comunicazione, Dizione & Soft Skills',
    description: 'Il fattore umano e vocale che fa la differenza nei team di lavoro.',
    skills: [
      { name: 'Dizione & Tecniche di Doppiaggio', level: 'Professionale', description: 'Articolazione perfetta, controllo del respiro e tono', highlight: true },
      { name: 'Public Speaking & Demo Presentation', level: 'Avanzato', description: 'Presentazione chiara di architetture a clienti e colleghi', highlight: true },
      { name: 'Ascolto Attivo & Empatia', level: 'Avanzato', description: 'Collaborazione fluida in team agili e cross-funzionali' },
      { name: 'Problem Solving & Adattabilità', level: 'Avanzato', description: 'Capacità di sintesi e rapido apprendimento' },
    ],
  },
];

export const QUICK_PROMPTS = [
  'Qual è il tuo stack tecnologico principale?',
  'Sei disponibile per posizioni Full-Remote?',
  'In che modo il tuo background in dizione aiuta nello sviluppo?',
  'Parlami del tuo progetto 3D Wild Sicily 3D',
  'Come posso contattarti per un colloquio?',
];

