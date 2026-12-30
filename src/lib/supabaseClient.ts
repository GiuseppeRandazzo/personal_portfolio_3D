import { createClient } from "@supabase/supabase-js";

// Estrazione delle variabili d'ambiente Supabase (supporta sia publishable key sia legacy anon key)
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  "";

// Controllo per verificare se le credenziali sono state configurate correttamente
export const isSupabaseConfigured =
  Boolean(supabaseUrl) &&
  Boolean(supabaseAnonKey) &&
  !supabaseUrl.includes("placeholder") &&
  !supabaseUrl.includes("tuo-progetto") &&
  !supabaseAnonKey.includes("tuo_anon_key") &&
  supabaseUrl.startsWith("http");

if (!isSupabaseConfigured && typeof window !== "undefined") {
  console.warn(
    "[Supabase] NEXT_PUBLIC_SUPABASE_URL o NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY / NEXT_PUBLIC_SUPABASE_ANON_KEY non configurati. Il form opererà in modalità simulazione.",
  );
}

// Inizializzazione del client Supabase
// Se le credenziali non sono presenti, usiamo un fallback valido per evitare crash di istanziazione
export const supabase = createClient(
  isSupabaseConfigured ? supabaseUrl : "https://placeholder.supabase.co",
  isSupabaseConfigured ? supabaseAnonKey : "placeholder-anon-key",
);

export interface ContactMessagePayload {
  name: string;
  email: string;
  message: string;
}

/**
 * Invia un messaggio alla tabella 'messages' di Supabase
 */
export async function sendContactMessage(payload: ContactMessagePayload) {
  if (!isSupabaseConfigured) {
    // Simulazione realistica in locale per consentire il test anche prima di aver collegato Supabase
    console.info(
      "[Mock Supabase] Simulazione invio messaggio avvenuta con successo:",
      payload,
    );
    await new Promise((resolve) => setTimeout(resolve, 800));
    return {
      data: { id: "mock-id-" + Date.now(), ...payload },
      error: null,
      isMock: true,
    };
  }

  const { error } = await supabase.from("messages").insert([
    {
      name: payload.name.trim(),
      email: payload.email.trim(),
      message: payload.message.trim(),
      status: "unread",
    },
  ]);

  return { data: null, error, isMock: false };
}
