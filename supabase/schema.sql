-- ==============================================================================
-- SCHEMA SUPABASE: TABELLA DEI MESSAGGI DI CONTATTO (PORTFOLIO GIUSEPPE RANDAZZO)
-- ==============================================================================
-- Istruzioni:
-- 1. Accedi alla dashboard di Supabase (https://app.supabase.com)
-- 2. Apri il tuo progetto -> SQL Editor
-- 3. Incolla ed esegui questo script
-- Crea la tabella 'messages' per raccogliere i messaggi inviati dal form di contatto
CREATE TABLE IF NOT EXISTS public.messages (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    message TEXT NOT NULL,
    status TEXT DEFAULT 'unread' CHECK (
        status IN ('unread', 'read', 'archived', 'replied')
    )
);
-- Indici per ottimizzare l'ordinamento e la ricerca
CREATE INDEX IF NOT EXISTS idx_messages_created_at ON public.messages(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_messages_status ON public.messages(status);
-- Abilitazione della Row Level Security (RLS)
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
-- 1. Politica di Inserimento Pubblico: chiunque (anche utenti non registrati/anon) può inviare un messaggio
CREATE POLICY "Consenti inserimento pubblico di messaggi" ON public.messages FOR
INSERT TO anon,
    authenticated WITH CHECK (
        length(trim(name)) > 0
        AND length(trim(email)) > 0
        AND length(trim(message)) > 0
    );
-- 2. Politica di Lettura Protetta: SOLO gli utenti autenticati (es. Giuseppe autenticato) possono leggere i messaggi
CREATE POLICY "Consenti lettura solo agli utenti autenticati" ON public.messages FOR
SELECT TO authenticated USING (true);
-- 3. Politica di Aggiornamento Protetta: solo utenti autenticati possono cambiare lo status in 'read'/'archived'
CREATE POLICY "Consenti modifica solo agli utenti autenticati" ON public.messages FOR
UPDATE TO authenticated USING (true);
-- Commenti descrittivi sui campi
COMMENT ON TABLE public.messages IS 'Messaggi ricevuti dal contact form del portfolio di Giuseppe Randazzo';
COMMENT ON COLUMN public.messages.status IS 'Stato del messaggio: unread, read, archived, replied';