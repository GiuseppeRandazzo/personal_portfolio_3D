import { NextRequest, NextResponse } from "next/server";
import Groq from "groq-sdk";
import { AI_SYSTEM_PROMPT } from "@/data/systemPrompt";

interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

const geminiApiKey = process.env.GEMINI_API_KEY?.trim() || "";
const isGeminiConfigured =
  geminiApiKey.length > 15 &&
  !geminiApiKey.toLowerCase().includes("placeholder") &&
  !geminiApiKey.toLowerCase().includes("tua_chiave");

const openRouterApiKey = process.env.OPENROUTER_API_KEY?.trim() || "";
const isOpenRouterConfigured =
  openRouterApiKey.startsWith("sk-or-") &&
  !openRouterApiKey.toLowerCase().includes("placeholder");

const groqApiKey = process.env.GROQ_API_KEY?.trim() || "";
const isGroqConfigured =
  groqApiKey.startsWith("gsk_") &&
  !groqApiKey.toLowerCase().includes("placeholder");

const groq = isGroqConfigured ? new Groq({ apiKey: groqApiKey }) : null;

interface GeminiContent {
  role: "user" | "model";
  parts: { text: string }[];
}

/**
 * Normalizza la cronologia per Gemini API:
 * - converte "assistant" in "model"
 * - scarta eventuali messaggi iniziali non inviati dall'utente (es. benvenuto)
 * - accorpa turni consecutivi con lo stesso ruolo
 */
function buildGeminiContents(messages: ChatMessage[]): GeminiContent[] {
  const recent = messages.slice(-8).filter((m) => m.role !== "system" && m.content.trim());
  const firstUserIndex = recent.findIndex((m) => m.role === "user");
  if (firstUserIndex === -1) return [];

  const contents: GeminiContent[] = [];
  for (const msg of recent.slice(firstUserIndex)) {
    const role: "user" | "model" = msg.role === "assistant" ? "model" : "user";
    const last = contents[contents.length - 1];
    if (last && last.role === role) {
      last.parts[0].text += `\n${msg.content}`;
    } else {
      contents.push({ role, parts: [{ text: msg.content }] });
    }
  }
  return contents;
}

async function callGemini(messages: ChatMessage[]) {
  const contents = buildGeminiContents(messages);
  if (contents.length === 0) {
    throw new Error("Nessun messaggio utente valido per Gemini.");
  }

  const preferred = process.env.GEMINI_MODEL?.trim();
  const candidates: {
    model: string;
    thinkingConfig?: { thinkingBudget?: number; thinkingLevel?: string };
  }[] = [
    ...(preferred ? [{ model: preferred }] : []),
    { model: "gemini-3.1-flash-lite", thinkingConfig: { thinkingBudget: 0 } },
    {
      model: "gemini-3.5-flash-lite",
      thinkingConfig: { thinkingLevel: "minimal" },
    },
    { model: "gemini-3.8-flash", thinkingConfig: { thinkingLevel: "minimal" } },
    { model: "gemini-flash-latest" },
  ];

  let lastError = "Gemini API non disponibile.";

  for (const candidate of candidates) {
    const { model, thinkingConfig } = candidate;
    const encodedModel = encodeURIComponent(model);
    const generationConfig: Record<string, unknown> = {
      temperature: 0.6,
      maxOutputTokens: 380,
    };
    if (thinkingConfig) {
      generationConfig.thinkingConfig = thinkingConfig;
    }

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodedModel}:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": geminiApiKey,
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: AI_SYSTEM_PROMPT }],
          },
          contents,
          generationConfig,
        }),
      },
    );

    if (response.ok) {
      const data = await response.json();
      const text: string | undefined =
        data?.candidates?.[0]?.content?.parts
          ?.filter(
            (p: { text?: string; thought?: boolean }) =>
              !p?.thought && typeof p?.text === "string",
          )
          .map((p: { text: string }) => p.text)
          .join("")
          .trim() || undefined;

      if (text) {
        return { reply: text, model };
      }
      lastError = `Risposta vuota da ${model}.`;
      continue;
    }

    const errorText = await response.text();
    lastError = `Gemini ${model} HTTP ${response.status}: ${errorText.slice(0, 200)}`;
  }

  throw new Error(lastError);
}

async function callOpenRouter(messages: ChatMessage[]) {
  const model =
    process.env.OPENROUTER_MODEL?.trim() ||
    "meta-llama/llama-3.3-70b-instruct:free";

  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${openRouterApiKey}`,
    },
    body: JSON.stringify({
      model,
      messages: [
        { role: "system", content: AI_SYSTEM_PROMPT },
        ...messages.slice(-8).map((msg) => ({
          role: msg.role === "assistant" ? "assistant" : "user",
          content: msg.content,
        })),
      ],
      temperature: 0.6,
      max_tokens: 600,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(
      `OpenRouter HTTP ${response.status}: ${errorText.slice(0, 200)}`,
    );
  }

  const data = await response.json();
  const reply: string | undefined = data?.choices?.[0]?.message?.content?.trim();
  if (!reply) {
    throw new Error("Risposta vuota da OpenRouter.");
  }
  return { reply, model: data?.model || model };
}

function isLikelyEnglish(text: string): boolean {
  const hasItalianMarkers =
    /\b(qual|quale|quali|ciao|salve|il|la|lo|gli|le|del|della|tuo|tua|tuoi|tue|sei|puoi|parlami|progetti|competenze|contattarmi|contattarti|colloquio|remoto|disponibile|disponibilità|dove|come|perché|cosa)\b/i.test(
      text,
    );
  if (hasItalianMarkers) return false;

  return /\b(hello|hi|hey|what|who|how|where|when|why|your|are|you|can|tell|skills|projects|remote|available|availability|contact|interview|experience|voice|english|hire|role|developer|about|tech)\b/i.test(
    text,
  );
}

function buildFallbackReply(rawMessage: string): string {
  const msg = rawMessage.toLowerCase();
  const english = isLikelyEnglish(msg);

  if (english) {
    if (
      msg.includes("stack") ||
      msg.includes("tech") ||
      msg.includes("skill") ||
      msg.includes("language")
    ) {
      return "My core stack focuses on **Next.js 14+ (App Router)**, **React**, **TypeScript**, **JavaScript (ES6+)**, **Angular**, **Tailwind CSS / SCSS**, **Web Accessibility (WCAG / PA)**, and **3D WebGL with React Three Fiber / Three.js**. On the backend, mobile, and AI side I work with **Python & Django REST**, **Node.js / Express**, **GraphQL**, **Supabase (PostgreSQL)**, **MySQL**, **React Native**, and LLM integrations (Gemini AI).";
    }
    if (
      msg.includes("remote") ||
      msg.includes("available") ||
      msg.includes("availability") ||
      msg.includes("where") ||
      msg.includes("location")
    ) {
      return "I'm based in **Palermo, Sicily (Italy)** and fully available for **Full-Remote** roles worldwide (or hybrid opportunities). I work comfortably with distributed teams and async communication.";
    }
    if (
      msg.includes("voice") ||
      msg.includes("diction") ||
      msg.includes("dubbing") ||
      msg.includes("communication")
    ) {
      return "My background in **diction, acting, and dubbing** strengthens my software engineering work: it lets me present technical architectures clearly, run engaging demos and sprint reviews, and communicate empathetically with stakeholders and cross-functional teams.";
    }
    if (
      msg.includes("project") ||
      msg.includes("3d") ||
      msg.includes("webgl") ||
      msg.includes("ai") ||
      msg.includes("portfolio")
    ) {
      return "In this portfolio I feature **[Wild Sicily 3D](https://wild-sicily-3d.vercel.app/)** (live 3D trekking experience in React Three Fiber), alongside real GitHub projects including **TrailSync Ride** (Django REST + React Native + AI), **Casting Board** (casting platform for theater & dubbing), **Vocal Timer** (React tool for voice actors), and **[Il Teatro nella Tua Città](https://giusepperandazzo.github.io/Il_teatro_nella_tua_citta/)** (live Angular app on GitHub Pages). Scroll down to **Projects** to explore them!";
    }
    if (
      msg.includes("contact") ||
      msg.includes("interview") ||
      msg.includes("email") ||
      msg.includes("linkedin") ||
      msg.includes("hire")
    ) {
      return "You can reach Giuseppe directly at **giusepperandazzo1104@gmail.com**, connect on [LinkedIn](https://linkedin.com/in/randazzo-giuseppe), check his [GitHub](https://github.com/GiuseppeRandazzo), or send a message using the **Contact** form right on this page!";
    }
    return "Thanks for reaching out! I'm Giuseppe Randazzo's assistant. I can share details about his **Full-Stack & 3D WebGL** skills (Next.js, React Three Fiber, Three.js, Supabase, AI), featured projects, remote availability, or his unique background in diction and dubbing. What would you like to know?";
  }

  if (
    msg.includes("stack") ||
    msg.includes("tecnologie") ||
    msg.includes("linguaggi") ||
    msg.includes("competenze")
  ) {
    return "Il mio stack principale include **Next.js 14+ (App Router)**, **React**, **TypeScript**, **JavaScript (ES6+)**, **Angular**, **Tailwind CSS / SCSS**, **Accessibilità WCAG / PA** e **3D WebGL (React Three Fiber / Three.js)**. Sul backend, mobile e AI lavoro con **Python & Django REST**, **Node.js / Express**, **GraphQL**, **Supabase (PostgreSQL)**, **MySQL**, **React Native** e integrazioni LLM (Gemini AI).";
  }
  if (
    msg.includes("remoto") ||
    msg.includes("disponibilità") ||
    msg.includes("disponibilita") ||
    msg.includes("dove vivi") ||
    msg.includes("palermo")
  ) {
    return "Vivo a **Palermo, Sicilia**, e sono pienamente disponibile per posizioni **Full-Remote** (in Italia o all’estero) oppure per modalità ibride. Sono abituato a collaborare con team distribuiti in modo autonomo e proattivo!";
  }
  if (
    msg.includes("dizione") ||
    msg.includes("doppiaggio") ||
    msg.includes("comunicazione") ||
    msg.includes("voce")
  ) {
    return "Il mio percorso in **dizione, recitazione e doppiaggio** è un valore aggiunto per l’ingegneria del software: mi permette di comunicare con massima chiarezza con stakeholder e clienti, facilitare sprint review e demo, e promuovere un clima collaborativo senza ambiguità nel team.";
  }
  if (
    msg.includes("progetti") ||
    msg.includes("3d") ||
    msg.includes("webgl") ||
    msg.includes("ai") ||
    msg.includes("portfolio")
  ) {
    return "In questo portfolio trovi in evidenza **[Wild Sicily 3D](https://wild-sicily-3d.vercel.app/)** (esperienza 3D in React Three Fiber), insieme ad altri progetti reali su GitHub: **TrailSync Ride** (Django REST + React Native + AI), **Casting Board** (piattaforma casting teatrale), **Vocal Timer** (tool React per doppiatori) e **[Il Teatro nella Tua Città](https://giusepperandazzo.github.io/Il_teatro_nella_tua_citta/)** (live su GitHub Pages). Scorri fino alla sezione **Progetti**!";
  }
  if (
    msg.includes("contatt") ||
    msg.includes("colloquio") ||
    msg.includes("email") ||
    msg.includes("linkedin")
  ) {
    return "Puoi scrivermi via email a **giusepperandazzo1104@gmail.com**, collegarti con me su [LinkedIn](https://linkedin.com/in/randazzo-giuseppe), visitare [GitHub](https://github.com/GiuseppeRandazzo) o compilare direttamente il modulo nella sezione **Contatti** di questo sito!";
  }
  return "Grazie per il messaggio! Come assistente AI di Giuseppe Randazzo, posso illustrarti le sue competenze **Full-Stack & 3D WebGL**, i progetti realizzati, la disponibilità per ruoli full-remote e il suo background unico in dizione e doppiaggio. Cosa vorresti approfondire?";
}

/**
 * Route Handler Serverless Next.js per la chat "Ask Giuseppe AI".
 * Ordine di priorità provider: Google Gemini -> OpenRouter -> Groq -> Fallback bilingue.
 * Tutte le chiavi API restano rigorosamente protette lato server.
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

    if (isGeminiConfigured) {
      const { reply, model } = await callGemini(messages);
      return NextResponse.json({
        reply,
        isSimulated: false,
        provider: "Gemini AI",
        model,
      });
    }

    if (isOpenRouterConfigured) {
      const { reply, model } = await callOpenRouter(messages);
      return NextResponse.json({
        reply,
        isSimulated: false,
        provider: "OpenRouter AI",
        model,
      });
    }

    if (groq) {
      const conversationPayload = [
        { role: "system" as const, content: AI_SYSTEM_PROMPT },
        ...messages.slice(-8).map((msg) => ({
          role:
            msg.role === "assistant" ? ("assistant" as const) : ("user" as const),
          content: msg.content,
        })),
      ];

      const chatCompletion = await groq.chat.completions.create({
        messages: conversationPayload,
        model: "llama-3.3-70b-versatile",
        temperature: 0.6,
        max_tokens: 600,
      });

      const reply =
        chatCompletion.choices[0]?.message?.content ||
        "Mi dispiace, non sono riuscito a elaborare una risposta in questo momento. Puoi contattare Giuseppe direttamente su LinkedIn!";

      return NextResponse.json({
        reply,
        isSimulated: false,
        provider: "Groq Llama 3",
        model: chatCompletion.model,
      });
    }

    const lastUserMessage =
      [...messages].reverse().find((m) => m.role === "user")?.content ||
      messages[messages.length - 1].content;

    return NextResponse.json({
      reply: buildFallbackReply(lastUserMessage),
      isSimulated: true,
      provider: "Smart Assistant",
      model: "built-in-fallback",
    });
  } catch (error: unknown) {
    console.error("[AI Chat API Error]:", error);
    const errorMessage =
      error instanceof Error ? error.message : "Errore interno";

    return NextResponse.json(
      {
        reply:
          "Si è verificato un piccolo intoppo temporaneo nel contattare il servizio AI. Puoi comunque consultare tutte le informazioni nel portfolio o contattare Giuseppe su [LinkedIn](https://linkedin.com/in/randazzo-giuseppe) oppure via email a **giusepperandazzo1104@gmail.com**!",
        provider: "Smart Assistant",
        isSimulated: true,
        error: errorMessage,
      },
      { status: 200 },
    );
  }
}
