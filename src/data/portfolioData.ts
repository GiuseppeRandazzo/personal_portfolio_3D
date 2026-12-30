export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: 'all' | 'ai' | '3d' | 'fullstack';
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
      'Applicazione web 3D immersiva progettata per esplorare itinerari di trekking e ambienti boschivi siciliani direttamente dal browser. Unisce esplorazione tridimensionale interattiva, interfaccia moderna e navigazione fluida su desktop e mobile.',
    category: '3d',
    categoryLabel: '3D & WebGL',
    tags: ['3D Web', 'WebGL', 'Interactive Experience', 'Responsive UI', 'Vercel'],
    metrics: 'Live 3D Demo',
    demoUrl: 'https://wild-sicily-3d.vercel.app/',
    githubUrl: 'https://github.com/GiuseppeRandazzo/sito-trekking-boschi',
    featured: true,
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: 'Frontend & 3D WebGL',
    description: 'Interfacce reattive, moderne e mondi tridimensionali a 60fps.',
    skills: [
      { name: 'Next.js 14+ (App Router)', level: 'Avanzato', description: 'Server Components, Streaming, API Routes', highlight: true },
      { name: 'React & TypeScript', level: 'Avanzato', description: 'Custom hooks, type safety rigoroso, performance', highlight: true },
      { name: 'React Three Fiber & Three.js', level: 'Intermedio/Avanzato', description: 'Scene 3D, luci PBR, animazioni e shader', highlight: true },
      { name: 'Tailwind CSS & Framer Motion', level: 'Avanzato', description: 'Design system moderni, microinterazioni e 3D Tilt' },
      { name: 'Angular', level: 'Intermedio', description: 'Componenti modulari, RxJS, TypeScript' },
      { name: 'HTML5, CSS3 & Responsive Design', level: 'Esperto', description: 'Semantica, accessibilità WCAG, Core Web Vitals' },
    ],
  },
  {
    category: 'Backend, Database & Cloud',
    description: 'Architetture robuste, persistenza dati e gestione serverless.',
    skills: [
      { name: 'Supabase & PostgreSQL', level: 'Avanzato', description: 'Row Level Security, triggers, indici, SQL', highlight: true },
      { name: 'Node.js & Express / Serverless', level: 'Avanzato', description: 'REST APIs, middleware, autenticazione JWT' },
      { name: 'Vercel Deployment & CI/CD', level: 'Avanzato', description: 'Serverless Edge, pipeline GitHub Actions', highlight: true },
      { name: 'Git & Version Control', level: 'Avanzato', description: 'GitFlow, code review, merge strategies' },
    ],
  },
  {
    category: 'AI & Next-Gen Technologies',
    description: 'Integrazione di modelli linguistici e flussi intelligenti.',
    skills: [
      { name: 'Google Gemini AI & LLM APIs', level: 'Avanzato', description: 'Integrazione inferenza veloce lato server, fallback multi-provider', highlight: true },
      { name: 'Prompt Engineering & System Personas', level: 'Avanzato', description: 'Ottimizzazione istruzioni, guardrails' },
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

