"use server";

// Form handlers. Until a mailing-list / CRM provider is chosen, submissions are forwarded to
// an optional webhook (set NEWSLETTER_WEBHOOK_URL / CONTACT_WEBHOOK_URL) and otherwise only logged.
// TODO: connect a real provider before launch so no submission is lost.

export type FormState = { ok: boolean; message: string } | null;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

async function forward(url: string | undefined, payload: Record<string, string>) {
  if (!url) {
    console.info("[form] no webhook configured, submission:", payload);
    return;
  }
  await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

export async function subscribe(_prev: FormState, data: FormData): Promise<FormState> {
  const email = String(data.get("email") ?? "").trim();
  if (!EMAIL.test(email)) return { ok: false, message: "Please enter a valid email address." };
  try {
    await forward(process.env.NEWSLETTER_WEBHOOK_URL, { type: "newsletter", email });
    return { ok: true, message: "Thank you — the taste of home is on its way to your inbox." };
  } catch {
    return { ok: false, message: "Something went wrong. Please try again in a moment." };
  }
}

export async function sendMessage(_prev: FormState, data: FormData): Promise<FormState> {
  const name = String(data.get("name") ?? "").trim();
  const email = String(data.get("email") ?? "").trim();
  const message = String(data.get("message") ?? "").trim();
  if (!name || !message) return { ok: false, message: "Please share your name and a message." };
  if (!EMAIL.test(email)) return { ok: false, message: "Please enter a valid email address." };
  try {
    await forward(process.env.CONTACT_WEBHOOK_URL, { type: "contact", name, email, message: message.slice(0, 4000) });
    return { ok: true, message: "Thank you for writing to us. We'll get back to you soon." };
  } catch {
    return { ok: false, message: "Something went wrong. Please try again in a moment." };
  }
}
