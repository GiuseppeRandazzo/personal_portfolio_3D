import { NextRequest, NextResponse } from "next/server";
import Groq from "groq-sdk";
import { GROQ_SYSTEM_PROMPT } from "@/data/systemPrompt";

// Inizializzazione sicura del client Groq sul server
const apiKey = process.env.GROQ_API_KEY;
const isGroqConfigured =
  Boolean(apiKey) &&
  !apiKey?.includes("placeholder") &&
  apiKey?.startsWith("gsk_");

const groq = isGroqConfigured
  ? new Groq({
      apiKey: apiKey,
    })
  : null;

interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

/**
 * Route Handler Serverless Next.js per la chat con Groq Llama 3
 * La chiave API rimane rigorosamente protetta sul server.
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { messages } = body as { messages: ChatMessage[] };

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: "Messaggi mancanti o formato non valido." },
        { status: 400 },
      );
    }

    // Modalità fallback/simulazione se la chiave Groq non è ancora configurata
    if (!groq) {
      const lastUserMsg = messages[messages.length - 1].content.toLowerCase();
      let reply = "";

      if (
        lastUserMsg.includes("stack") ||
        lastUserMsg.includes("tecnologie") ||
        lastUserMsg.includes("linguaggi")
      ) {
        reply =
          "Il mio stack principale è incentrato su **Next.js 14+ (App Router)**, **TypeScript**, **React**, **Tailwind CSS** e grafica 3D con **React Three Fiber / Three.js**. Sul backend e cloud utilizzo **Supabase (PostgreSQL, RLS)**, Node.js e modelli AI tramite Groq (Llama 3).";
      } else if (
        lastUserMsg.includes("remoto") ||
        lastUserMsg.includes("disponibilità") ||
        lastUserMsg.includes("dove vivi") ||
        lastUserMsg.includes("palermo")
      ) {
        reply =
          "Vivo a **Palermo, Sicilia**, e sono pienamente disponibile per posizioni **Full-Remote** (in Italia o all’estero) oppure per modalità ibride. Sono abituato a collaborare con team distribuiti in modo autonomo e proattivo!";
      } else if (
        lastUserMsg.includes("dizione") ||
        lastUserMsg.includes("doppiaggio") ||
        lastUserMsg.includes("comunicazione") ||
        lastUserMsg.includes("voce")
      ) {
        reply =
          "Il mio percorso in **dizione, recitazione e doppiaggio** è un valore aggiunto per l’ingegneria del software: mi permette di comunicare con massima chiarezza con stakeholder e clienti, facilitare le sprint review e le demo, e promuovere un clima collaborativo e senza ambiguità nel team.";
      } else if (
        lastUserMsg.includes("progetti") ||
        lastUserMsg.includes("ai") ||
        lastUserMsg.includes("portfolio")
      ) {
        reply =
          "Tra i miei progetti di punta trovi **SynthVoice AI** (agente vocale a bassa latenza con visualizzatore 3D), **OmniSphere 3D** (esperienza WebGL interattiva a 60 FPS) ed **EchoFlow** (piattaforma per studi di doppiaggio su Supabase). Puoi esplorarli direttamente nella sezione Progetti qui sotto!";
      } else if (
        lastUserMsg.includes("contatt") ||
        lastUserMsg.includes("colloquio") ||
        lastUserMsg.includes("email") ||
        lastUserMsg.includes("linkedin")
      ) {
        reply =
          "Puoi scrivermi via email a **giusepperandazzo.dev@gmail.com**, collegarti con me su [LinkedIn](https://linkedin.com/in/randazzo-giuseppe) o compilare direttamente il modulo nella sezione **Contatti** di questo sito!";
      } else {
        reply =
          "Grazie per il messaggio! Come assistente AI di Giuseppe Randazzo, posso illustrarti le sue competenze in Next.js, 3D WebGL, AI Engineering e il suo background unico in dizione e doppiaggio. Cosa vorresti approfondire per la tua ricerca?";
      }

      return NextResponse.json({
        reply,
        isSimulated: true,
        model: "simulated-llama3-fallback",
      });
    }

    // Costruzione della conversazione con System Prompt
    const conversationPayload = [
      {
        role: "system" as const,
        content: GROQ_SYSTEM_PROMPT,
      },
      ...messages.slice(-8).map((msg) => ({
        role:
          msg.role === "assistant" ? ("assistant" as const) : ("user" as const),
        content: msg.content,
      })),
    ];

    // Chiamata all'API di Groq con Llama 3
    const chatCompletion = await groq.chat.completions.create({
      messages: conversationPayload,
      model: "llama-3.3-70b-versatile",
      temperature: 0.6,
      max_tokens: 600,
    });

    const reply =
      chatCompletion.choices[0]?.message?.content ||
      "Mi dispiace, non sono riuscito a elaborare una risposta in questo momento. Ti invito a contattare Giuseppe direttamente su LinkedIn o tramite il modulo di contatto!";

    return NextResponse.json({
      reply,
      isSimulated: false,
      model: chatCompletion.model,
    });
  } catch (error: any) {
    console.error("[Groq API Error]:", error);

    // Fallback amichevole in caso di errore di rate-limiting o rete
    return NextResponse.json(
      {
        reply:
          "Si è verificato un piccolo intoppo temporaneo nel contattare il server Groq AI. Puoi comunque consultare tutte le informazioni sul portfolio o contattare Giuseppe via LinkedIn (linkedin.com/in/randazzo-giuseppe)!",
        error: error.message || "Errore interno",
      },
      { status: 200 },
    );
  }
}
