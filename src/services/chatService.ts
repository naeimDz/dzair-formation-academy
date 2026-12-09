export interface ChatHistoryEntry {
  role: 'user' | 'model';
  parts: { text: string }[];
}

export async function sendChatMessage(
  history: ChatHistoryEntry[],
  message: string
): Promise<string> {
  const res = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ history, message }),
  });

  if (res.status === 404 && import.meta.env.DEV) {
    return 'تنبيه محلي: لتشغيل /api/chat أثناء التطوير استعمل الأمر npx vercel dev.';
  }

  let data: { reply?: string; error?: string } | null = null;
  try {
    data = await res.json();
  } catch {
    data = null;
  }

  if (!res.ok) {
    return (
      data?.error ||
      'تعذر الاتصال بالمساعد حالياً. يرجى المحاولة لاحقاً أو الاتصال على 0770526454.'
    );
  }

  return (
    data?.reply ||
    'تعذر استلام الرد حالياً. يرجى المحاولة مرة أخرى أو الاتصال على 0770526454.'
  );
}
