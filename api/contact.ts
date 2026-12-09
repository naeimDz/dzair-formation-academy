interface RateEntry {
  count: number;
  resetAt: number;
}

const RATE_LIMIT_MAX = 5;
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

export async function POST(request: Request): Promise<Response> {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "anon";

  if (isRateLimited(ip)) {
    return Response.json(
      { error: "تم إرسال عدة طلبات متتالية. يرجى الانتظار دقيقة ثم المحاولة." },
      { status: 429 }
    );
  }

  let body: {
    name?: unknown;
    phone?: unknown;
    requestType?: unknown;
    wilaya?: unknown;
    machines?: unknown;
  };

  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "صيغة الطلب غير صالحة." }, { status: 400 });
  }

  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const phone = typeof body?.phone === "string" ? body.phone.trim() : "";
  const requestType =
    typeof body?.requestType === "string" ? body.requestType.trim() : "";
  const wilaya = typeof body?.wilaya === "string" ? body.wilaya.trim() : "";
  const machines = Array.isArray(body?.machines)
    ? body.machines
        .map((m) => (typeof m === "string" ? m.trim().slice(0, 80) : ""))
        .filter(Boolean)
    : [];

  if (
    name.length < 2 ||
    name.length > 100 ||
    !/^[0-9+\s()-]{8,20}$/.test(phone) ||
    requestType.length < 1 ||
    requestType.length > 60 ||
    wilaya.length < 1 ||
    wilaya.length > 60 ||
    machines.length < 1 ||
    machines.length > 20
  ) {
    return Response.json(
      {
        error:
          "يرجى ملء جميع الحقول المطلوبة بشكل صحيح واختيار آلة واحدة على الأقل.",
      },
      { status: 400 }
    );
  }

  const telegramToken =
    process.env.TELEGRAM_BOT_TOKEN || process.env.VITE_TELEGRAM_BOT_TOKEN;
  const telegramChatId =
    process.env.TELEGRAM_CHAT_ID || process.env.VITE_TELEGRAM_CHAT_ID;

  if (!telegramToken || !telegramChatId) {
    return Response.json({ ok: true, delivered: false }, { status: 200 });
  }

  const machinesText = machines.map((m) => `• ${escapeHtml(m)}`).join("\n");
  const html = [
    "<b>📩 طلب تسجيل / تواصل جديد</b>",
    `<b>الاسم:</b> ${escapeHtml(name)}`,
    `<b>الهاتف:</b> ${escapeHtml(phone)}`,
    `<b>نوع الطلب:</b> ${escapeHtml(requestType)}`,
    `<b>الولاية:</b> ${escapeHtml(wilaya)}`,
    `<b>الآلات المختارة:</b>\n${machinesText}`,
  ].join("\n");

  try {
    const res = await fetch(
      `https://api.telegram.org/bot${telegramToken}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: telegramChatId,
          text: html,
          parse_mode: "HTML",
        }),
        signal: AbortSignal.timeout(3500),
      }
    );

    return Response.json({ ok: true, delivered: res.ok }, { status: 200 });
  } catch (error) {
    console.error("[api/contact] Telegram delivery error:", error);
    return Response.json({ ok: true, delivered: false }, { status: 200 });
  }
}

export async function GET(): Promise<Response> {
  return Response.json({ error: "Method Not Allowed" }, { status: 405 });
}
