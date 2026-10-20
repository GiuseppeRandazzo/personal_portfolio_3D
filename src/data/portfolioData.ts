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
  role: 'Front-End / Full-Stack Developer',
  focus: 'Next.js • 3D WebGL • AI Engineering & Comunicazione Vocale',
  tagline: 'Codice che parla. Parola che connette.',
  location: 'Palermo, Sicilia (Italia)',
  availability: 'Disponibile per opportunità Full-Remote & Ibride',
  email: 'giusepperandazzo.dev@gmail.com',
  github: 'https://github.com/GiuseppeRandazzo',
  linkedin: 'https://linkedin.com/in/randazzo-giuseppe',
  bioShort:
    'Sviluppatore Full-Stack specializzato nell’ecosistema React/Next.js e WebGL 3D, con un solido background professionale in dizione, doppiaggio e comunicazione verbale. Unisco precisione ingegneristica e capacità espressiva per creare prodotti web memorabili, accessibili e orientati alle persone.',
  bioDetailed: {
    engineering:
      'Progetto e sviluppo applicazioni web scalabili con Next.js 14+ (App Router), TypeScript e Tailwind CSS. Integro ambienti 3D interattivi a 60 FPS con React Three Fiber e Three.js, uniti ad architetture serverless, database Supabase e modelli di intelligenza artificiale di ultima generazione via Groq e Llama 3.',
    communication:
      'Il mio percorso formativo e professionale in dizione, modulazione vocale e doppiaggio rappresenta un moltiplicatore strategico: facilita la comunicazione empatica con stakeholder e recruiter, velocizza i processi di code review e allineamento nei team cross-funzionali, e garantisce presentazioni tecniche coinvolgenti e prive di ambiguità.',
  },
};

export const PROJECTS: Project[] = [
  {
    id: 'synth-voice-ai',
    title: 'SynthVoice AI Assistant',
    tagline: 'Agente vocale e visualizzatore di frequenze audio in tempo reale',
    description:
      'Piattaforma Next.js per l’interazione con assistenti intelligenti a bassissima latenza. Include visualizzatore audio 3D reattivo alle frequenze vocali, elaborazione con Groq Llama 3 e sintesi vocale neurale.',
    category: 'ai',
    categoryLabel: 'AI & Next.js',
    tags: ['Next.js 14', 'TypeScript', 'Groq Llama 3', 'Three.js', 'Web Audio API', 'Tailwind CSS'],
    metrics: '< 800ms latenza di risposta',
    demoUrl: 'https://github.com/GiuseppeRandazzo',
    githubUrl: 'https://github.com/GiuseppeRandazzo',
    featured: true,
  },
  {
    id: 'omnishere-3d',
    title: 'OmniSphere 3D Experience',
    tagline: 'Showcase WebGL immersivo con shader custom e simulazione fisica',
    description:
      'Esperienza WebGL interattiva costruita con React Three Fiber e Drei. Permette l’esplorazione e la manipolazione di geometrie poligonali animate da shader GLSL procedurali con illuminazione dinamica PBR.',
    category: '3d',
    categoryLabel: '3D & WebGL',
    tags: ['React Three Fiber', 'Three.js', 'Drei', 'GLSL Shaders', 'Framer Motion'],
    metrics: '60 FPS stabili su desktop e mobile',
    demoUrl: 'https://github.com/GiuseppeRandazzo',
    githubUrl: 'https://github.com/GiuseppeRandazzo',
    featured: true,
  },
  {
    id: 'echoflow-studio',
    title: 'EchoFlow Dubbing Suite',
    tagline: 'Piattaforma collaborativa per studi di doppiaggio e speaker',
    description:
      'Web app Full-Stack concepita specificamente per speaker, doppiatori e fonici. Consente la sincronizzazione automatica timecode video-copione, annotazioni fonetiche e salvataggio take su Supabase con autenticazione RLS.',
    category: 'fullstack',
    categoryLabel: 'Full-Stack',
    tags: ['Next.js 14', 'Supabase', 'PostgreSQL', 'TypeScript', 'Tailwind CSS'],
    metrics: '99.9% accuratezza timecode',
    demoUrl: 'https://github.com/GiuseppeRandazzo',
    githubUrl: 'https://github.com/GiuseppeRandazzo',
    featured: true,
  },
  {
    id: 'nexus-core-portal',
    title: 'NexusCore Management Hub',
    tagline: 'Dashboard enterprise con permessi granulari e data streaming',
    description:
      'Applicazione enterprise per la gestione operativa di team e flussi di lavoro. Integra Server Actions di Next.js, caching ottimistico, visualizzazioni dati complesse e auditing su PostgreSQL.',
    category: 'fullstack',
    categoryLabel: 'Full-Stack',
    tags: ['Next.js App Router', 'TypeScript', 'Supabase', 'Tailwind CSS', 'Server Actions'],
    metrics: '100/100 Lighthouse Performance',
    demoUrl: 'https://github.com/GiuseppeRandazzo',
    githubUrl: 'https://github.com/GiuseppeRandazzo',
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
      { name: 'Groq Cloud API & Llama 3', level: 'Avanzato', description: 'Integrazione inferenza ultra-veloce, latency < 1s', highlight: true },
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
  'Parlami dei tuoi progetti 3D e intelligenza artificiale',
  'Come posso contattarti per un colloquio?',
];

