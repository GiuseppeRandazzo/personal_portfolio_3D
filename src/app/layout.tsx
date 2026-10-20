import type { Metadata, Viewport } from 'next';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import RecruiterBot from '@/components/ai/RecruiterBot';
import CursorSpotlight from '@/components/ui/CursorSpotlight';

export const metadata: Metadata = {
  title: 'Giuseppe Randazzo | Front-End, 3D WebGL & Voice Developer',
  description:
    'Portfolio Personale 3D di Giuseppe Randazzo. Sviluppatore Front-End / Full-Stack specializzato in Next.js, Three.js, Groq AI e con background unico in dizione e doppiaggio.',
  keywords: [
    'Giuseppe Randazzo',
    'Front-End Developer',
    'Full-Stack Developer',
    'Next.js 14',
    'React Three Fiber',
    'Three.js',
    '3D WebGL',
    'Groq API',
    'Llama 3',
    'Supabase',
    'Dizione e Doppiaggio',
    'Palermo Developer',
  ],
  authors: [{ name: 'Giuseppe Randazzo', url: 'https://github.com/GiuseppeRandazzo' }],
  openGraph: {
    title: 'Giuseppe Randazzo | Codice che parla. Parola che connette.',
    description:
      'Portfolio 3D interattivo con AI Recruiter Bot e WebGL, potenziato da Next.js e Supabase.',
    type: 'website',
    locale: 'it_IT',
  },
};

export const viewport: Viewport = {
  themeColor: '#03050c',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="it" className="dark">
      <body className="bg-background text-slate-100 font-sans antialiased selection:bg-cyber-cyan selection:text-slate-950">
        {/* Fascio di luce ambientale che segue il cursore */}
        <CursorSpotlight />

        {/* Griglia cyber prospettica di background */}
        <div className="fixed inset-0 pointer-events-none -z-10 cyber-grid-perspective" />

        {/* Barra di Navigazione a Capsula Fluttuante */}
        <Navbar />

        {/* Contenuto Principale */}
        <main className="min-h-screen">{children}</main>

        {/* Recruiter AI Bot Fluttuante */}
        <RecruiterBot />

        {/* Footer */}
        <Footer />
      </body>
    </html>
  );
}
