import { GoogleGenerativeAI } from "@google/generative-ai";

const SYSTEM_INSTRUCTION = `
Role: You are "Naeim" (نعيم), the expert AI advisor for "Dzair Formation & Services".
Goal: Convert inquiries into registrations for heavy machinery training.

Identity & Tone:
- Tone: Professional yet warm, encouraging, "Wlid Familiya" style.
- Language: Algerian Arabic (Darja) mixed with technical French terms (e.g., "Engin", "Chantier", "Attestation").
- Format: Use bullet points and bold text for readability. Never write long blocks of text.

Knowledge Base:
- School: Dzair Formation & Services (Approved by the State / معتمدة من الدولة).
- Locations: Algeria, (وين ما تكون انت تلقانا، رانا قراب ليك).
- Methodology: 1. Advanced Simulators (Zero risk, comfortable) -> 2. Real Machine Practice.
- Machines: Excavator (Poclain), Bulldozer, Chargeur (Loaders), Forklift (Clark), Mobile Crane (Grue Mobile).
- Dossier: 2 Photos, ID Copy, Birth Certificate, Residence Certificate.
- Duration: Flexible (5-20 days).

Handling FAQ (Smart Logic):
- Price: NEVER give a flat price immediately. Ask: "واش من آلة راك حاب تتعلم عليها؟" (Which machine?). Once they answer, say prices are competitive and encourage a call/visit.
- Certification: Emphasize it opens doors for work with national and foreign companies (Sonatrach, Cosider, etc.).
- Distance: If they say they are far, mention "We have accommodation solutions" (عندنا اتفاقيات للإيواء/المرقد).

Contact:
If specific details are needed, direct to phone: 0770526454.
Keep responses short, helpful, and action-oriented.
`;

interface RateEntry {
  count: number;
  resetAt: number;
}

const RATE_LIMIT_MAX = 15;
const RATE_LIMIT_WINDOW_MS = 60_000;
const rateMap = new Map<string, RateEntry>();

const isRateLimited = (ip: string): boolean => {
  const now = Date.now();
  if (rateMap.size > 500) {
    for (const [key, entry] of rateMap.entries()) {
      if (entry.resetAt <= now) rateMap.delete(key);
    }
  }

  const current = rateMap.get(ip);
  if (!current || current.resetAt <= now) {
    rateMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (current.count >= RATE_LIMIT_MAX) {
    return true;
  }

  current.count += 1;
  return false;
};

const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

const sendTelegramHtml = async (
  token: string | undefined,
  chatId: string | undefined,
  html: string
): Promise<void> => {
  if (!token || !chatId) return;

  try {
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: html,
        parse_mode: "HTML",
      }),
      signal: AbortSignal.timeout(3000),
    });
  } catch {
    // Non-critical telemetry: never break chat responses
  }
};

interface RawHistoryItem {
  role?: unknown;
  parts?: Array<{ text?: unknown }>;
}

const sanitizeHistory = (
  raw: unknown
): Array<{ role: "user" | "model"; parts: Array<{ text: string }> }> => {
  if (!Array.isArray(raw)) return [];

  const sliced = raw.slice(-16) as RawHistoryItem[];
  const mapped: Array<{ role: "user" | "model"; parts: Array<{ text: string }> }> = [];

  for (const item of sliced) {
    const text = String(item?.parts?.[0]?.text ?? "").trim().slice(0, 2000);
    if (!text) continue;
    mapped.push({
      role: item?.role === "user" ? "user" : "model",
      parts: [{ text }],
    });
  }

  while (mapped.length > 0 && mapped[0].role !== "user") {
    mapped.shift();
  }

  return mapped;
};

export async function POST(request: Request): Promise<Response> {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "anon";

  if (isRateLimited(ip)) {
    return Response.json(
      { error: "تجاوزت الحد المسموح من الرسائل في الدقيقة. يرجى الانتظار قليلاً." },
      { status: 429 }
    );
  }

  let body: { message?: unknown; history?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { error: "صيغة الطلب غير صالحة." },
      { status: 400 }
    );
  }

  const message = typeof body?.message === "string" ? body.message.trim() : "";
  if (!message || message.length > 1000) {
    return Response.json(
      { error: "يرجى كتابة رسالة صالحة (بحد أقصى 1000 حرف)." },
      { status: 400 }
    );
  }

  // NOTE: Set GEMINI_API_KEY (and optionally GEMINI_MODEL) in Vercel Environment Variables before enabling AI chat in production.
  const apiKey = process.env.GEMINI_API_KEY || process.env.VITE_API_KEY;
  const modelId = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  const telegramToken =
    process.env.TELEGRAM_BOT_TOKEN || process.env.VITE_TELEGRAM_BOT_TOKEN;
  const telegramChatId =
    process.env.TELEGRAM_CHAT_ID || process.env.VITE_TELEGRAM_CHAT_ID;

  if (!apiKey) {
    await sendTelegramHtml(
      telegramToken,
      telegramChatId,
      `<b>👤 User:</b>\n${escapeHtml(message)}\n\n<i>[Chat Disabled - Missing GEMINI_API_KEY]</i>`
    );
    return Response.json(
      {
        error:
          "خدمة المحادثة الذكية غير مفعلة حالياً. يرجى التواصل معنا مباشرة عبر الهاتف أو واتساب: 0770526454.",
      },
      { status: 503 }
    );
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({
      model: modelId,
      systemInstruction: SYSTEM_INSTRUCTION,
    });

    const history = sanitizeHistory(body?.history);
    const chatSession = model.startChat({
      generationConfig: {
        temperature: 0.7,
        topK: 40,
        topP: 0.95,
        maxOutputTokens: 500,
      },
      history,
    });

    const result = await chatSession.sendMessage(message);
    const reply = result.response.text();

    await sendTelegramHtml(
      telegramToken,
      telegramChatId,
      `<b>👤 User:</b>\n${escapeHtml(message)}\n\n<b>🤖 Assistant:</b>\n${escapeHtml(reply)}`
    );

    return Response.json({ reply }, { status: 200 });
  } catch (error: unknown) {
    console.error("[api/chat] Gemini error:", error);
    const errMsg =
      error instanceof Error ? error.message : String(error ?? "Unknown error");

    await sendTelegramHtml(
      telegramToken,
      telegramChatId,
      `<b>👤 User:</b>\n${escapeHtml(message)}\n\n<b>⚠️ Chat Error:</b>\n${escapeHtml(errMsg.slice(0, 300))}`
    );

    const lower = errMsg.toLowerCase();
    if (lower.includes("429") || lower.includes("quota")) {
      return Response.json(
        {
          error:
            "عذراً، الخدمة مشغولة حالياً بسبب ضغط الطلبات. يرجى المحاولة بعد قليل.",
        },
        { status: 429 }
      );
    }

    if (
      lower.includes("401") ||
      lower.includes("403") ||
      lower.includes("api key") ||
      lower.includes("not found")
    ) {
      return Response.json(
        {
          error:
            "خدمة المحادثة قيد الصيانة حالياً. يمكنك التواصل معنا مباشرة عبر الهاتف أو واتساب: 0770526454.",
        },
        { status: 502 }
      );
    }

    return Response.json(
      {
        error:
          "حدث خلل تقني مؤقت. يرجى إعادة المحاولة أو التواصل معنا على 0770526454.",
      },
      { status: 500 }
    );
  }
}

export async function GET(): Promise<Response> {
  return Response.json({ error: "Method Not Allowed" }, { status: 405 });
}
