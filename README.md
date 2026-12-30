# 🌌 Portfolio Personale 3D & Recruiter AI — Giuseppe Randazzo

> **"Codice che parla. Parola che connette."**  
> Portfolio interattivo con grafica 3D WebGL (Three.js / React Three Fiber), assistente AI per recruiter potenziato da Google Gemini AI (con fallback opzionali OpenRouter/Groq e modalità bilingue integrata) e gestione persistente dei contatti tramite Supabase (PostgreSQL con Row Level Security).

---

## 🚀 Panoramica del Progetto

Questo portfolio unisce l’architettura web moderna su **Next.js 14+ (App Router)** e l'eccellenza visiva del **3D WebGL** con un elemento distintivo unico: il background professionale di **Giuseppe Randazzo** in **dizione, recitazione e doppiaggio**. La sintesi perfetta tra precisione tecnica computazionale ed empatia comunicativa.

### ✨ Caratteristiche Principali

- **Hero 3D Interattivo**: Scena WebGL fluida a 60 FPS con scultura olografica che reagisce ai movimenti del mouse, illuminazione dinamica PBR e particelle stellari (`@react-three/fiber`, `@react-three/drei`).
- **Recruiter AI Bot ("Ask Giuseppe AI")**: Widget di chat in tempo reale fluttuante, alimentato da **Google Gemini AI** (con supporto opzionale a OpenRouter e Groq + fallback intelligente bilingue IT/EN). Risponde a qualsiasi domanda di recruiter e hiring manager sul profilo e sui progetti.
- **Card Progetti 3D Tilt**: Inclinazione prospettica e bagliore speculare dinamico calcolato con **Framer Motion**.
- **Contact Form su Supabase**: Connessione diretta a database PostgreSQL con policy **Row Level Security (RLS)** per l'inserimento pubblico sicuro e la riservatezza dei messaggi.
- **Sicurezza Serverless**: Le chiavi segrete (`GEMINI_API_KEY` / eventuali chiavi alternative) sono custodite e utilizzate esclusivamente lato server nella rotta `app/api/chat/route.ts`.
- **Zero Hydration Mismatch & Performance**: Caricamento asincrono (`next/dynamic`) dei moduli 3D con skeleton di fallback per massimizzare i Core Web Vitals e il punteggio Lighthouse.

---

## 🛠️ Stack Tecnologico

| Ambito                       | Tecnologie                                                          |
| :--------------------------- | :------------------------------------------------------------------ |
| **Framework**                | Next.js 14 (App Router) + TypeScript                                |
| **Stile & Animazioni**       | Tailwind CSS + Framer Motion + Lucide React                         |
| **Grafica 3D**               | Three.js + React Three Fiber + React Three Drei                     |
| **Intelligenza Artificiale** | Google Gemini AI API (opzionali: OpenRouter / Groq)                 |
| **Database & Auth**          | Supabase (PostgreSQL + Row Level Security)                          |
| **Deployment**               | Vercel (Edge Network & Serverless Functions)                        |

---

## 📁 Struttura della Codebase

```
personal_portfolio_3D/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── chat/
│   │   │       └── route.ts            # Serverless Route Handler protetto per Groq Llama 3
│   │   ├── globals.css                 # Temi scuri cyber, neon glow, custom scrollbar
│   │   ├── layout.tsx                  # Root layout, metadata SEO, Navbar, Footer & AI Bot
│   │   └── page.tsx                    # Landing page con Hero, About, Projects, Skills, Contact
│   ├── components/
│   │   ├── 3d/
│   │   │   ├── HeroCanvas.tsx          # Canvas R3F con Suspense e scheletro di caricamento
│   │   │   └── HologramOrb.tsx         # Sfera 3D olografica reattiva con MeshDistortMaterial
│   │   ├── ai/
│   │   │   └── RecruiterBot.tsx        # Widget "Ask Giuseppe AI" con prompt rapidi
│   │   ├── layout/
│   │   │   ├── Navbar.tsx              # Sticky header sfocato con status e social links
│   │   │   └── Footer.tsx              # Footer con indicatori di sistema e coordinate Palermo
│   │   ├── sections/
│   │   │   ├── HeroSection.tsx         # Tagline, Canvas 3D e pulsanti d'azione
│   │   │   ├── AboutSection.tsx        # Layout 2 colonne: Full-Stack vs Dizione & Doppiaggio
│   │   │   ├── ProjectsSection.tsx     # Filtro per categoria e card con effetto 3D Tilt
│   │   │   ├── SkillsSection.tsx       # Griglia di competenze tecniche e relazionali
│   │   │   └── ContactSection.tsx      # Form collegato a Supabase con feedback istantaneo
│   │   └── ui/
│   │       ├── TiltCard.tsx            # Card con fisica d'inclinazione 3D e riflesso ottico
│   │       └── TechBadge.tsx           # Badge per linguaggi e tecnologie
│   ├── data/
│   │   ├── portfolioData.ts            # Progetti, competenze, informazioni personali e FAQ
│   │   └── systemPrompt.ts             # System Prompt dettagliato per Groq Llama 3
│   └── lib/
│       ├── supabaseClient.ts           # Client Supabase con fallback per sviluppo locale
│       └── utils.ts                    # Utility class names (clsx + tailwind-merge)
├── supabase/
│   └── schema.sql                      # Script SQL per la tabella 'messages' e policy RLS
├── .env.example                        # Template pulito delle variabili d'ambiente
├── .env.local                          # Variabili locali (non committate)
├── tailwind.config.ts                  # Configurazione colori, gradienti e animazioni
└── README.md
```

---

## ⚙️ Configurazione Locale

### 1. Clona il repository ed entra nella cartella
```bash
git clone https://github.com/GiuseppeRandazzo/personal_portfolio_3D.git
cd personal_portfolio_3D
```

### 2. Installa le dipendenze
```bash
npm install
```

### 3. Configura le variabili d'ambiente
Copia il file `.env.example` in `.env.local`:
```bash
cp .env.example .env.local
```
Apri `.env.local` e inserisci le tue credenziali:
```env
# Google Gemini API Key (consigliata, gratuita su https://aistudio.google.com/apikey)
GEMINI_API_KEY=tua_chiave_gemini_reale

# Alternative opzionali:
# OPENROUTER_API_KEY=sk-or-tuo_token_openrouter
# GROQ_API_KEY=gsk_tuo_token_groq

# Supabase (per il form di contatto)
NEXT_PUBLIC_SUPABASE_URL=https://tuo-progetto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tuo_anon_key_supabase
```

> **Nota di sviluppo**: se lasci i placeholder, sia la chat che il contact form includono una modalità di simulazione locale automatica per testare l'interfaccia grafica anche senza connessione alle API esterne!

### 4. Setup Database su Supabase
1. Accedi alla tua dashboard su [Supabase](https://app.supabase.com) e crea un nuovo progetto.
2. Apri la sezione **SQL Editor**.
3. Copia e incolla il contenuto del file `supabase/schema.sql`:
```sql
CREATE TABLE IF NOT EXISTS public.messages (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    message TEXT NOT NULL,
    status TEXT DEFAULT 'unread' CHECK (status IN ('unread', 'read', 'archived', 'replied'))
);

ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Consenti inserimento pubblico di messaggi"
    ON public.messages
    FOR INSERT
    TO anon, authenticated
    WITH CHECK (
        length(trim(name)) > 0 AND
        length(trim(email)) > 0 AND
        length(trim(message)) > 0
    );

CREATE POLICY "Consenti lettura solo agli utenti autenticati"
    ON public.messages
    FOR SELECT
    TO authenticated
    USING (true);
```
4. Clicca su **Run** per creare la tabella e applicare la Row Level Security.

### 5. Avvia il server di sviluppo
```bash
npm run dev
```
Apri [http://localhost:3000](http://localhost:3000) nel browser per visualizzare l'applicazione.

---

## 🌐 Guida Passo-Passo per il Deploy su Vercel

Il progetto è pre-configurato per un deploy immediato su **Vercel**:

### Passo 1: Collega il repository GitHub
1. Vai su [Vercel](https://vercel.com) ed effettua il login.
2. Fai clic su **"Add New..."** -> **"Project"**.
3. Seleziona il repository `GiuseppeRandazzo/personal_portfolio_3D` dall'elenco di GitHub e clicca su **Import**.

### Passo 2: Configura le Environment Variables
Prima di cliccare su Deploy, espandi la sezione **Environment Variables** e inserisci le seguenti tre variabili:
- `GEMINI_API_KEY`: la tua chiave API gratuita di Google AI Studio (in alternativa `OPENROUTER_API_KEY` o `GROQ_API_KEY`).
- `NEXT_PUBLIC_SUPABASE_URL`: l'URL del tuo database Supabase (es. `https://xyzcompany.supabase.co`).
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: la chiave anonima pubblica di Supabase.

### Passo 3: Esegui il Deploy
1. Vercel rileverà automaticamente il framework **Next.js**.
2. Fai clic su **"Deploy"**.
3. In meno di due minuti, la tua applicazione sarà online con certificato SSL e CDN globale attiva!

### Passo 4: CI/CD Automatico
- Ogni commit o pull request inviato al ramo `main` su GitHub innescherà automaticamente una nuova build di produzione su Vercel.

---

## 👤 Profilo Autore

**Giuseppe Randazzo**  
- **Ruolo**: Full-Stack Developer & Voice Specialist  
- **Città**: Palermo, Sicilia (Disponibile Full-Remote)  
- **LinkedIn**: [linkedin.com/in/randazzo-giuseppe](https://linkedin.com/in/randazzo-giuseppe)  
- **GitHub**: [github.com/GiuseppeRandazzo](https://github.com/GiuseppeRandazzo)  
- **Email**: [giusepperandazzo1104@gmail.com](mailto:giusepperandazzo1104@gmail.com)  

---

*Costruito con passione unendo codice, grafica 3D e comunicazione umana.*
