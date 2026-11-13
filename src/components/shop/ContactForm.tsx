"use client";

import { useActionState } from "react";
import { sendMessage } from "@/app/actions";
import Button from "@/components/ui/Button";

const field =
  "w-full rounded-card border border-chocolate/15 bg-white/60 px-4 py-3.5 text-base outline-none transition-colors placeholder:text-chocolate/35 focus:border-maroon";

export default function ContactForm() {
  const [state, action, pending] = useActionState(sendMessage, null);

  if (state?.ok) {
    return (
      <div role="status" className="flex flex-col justify-center rounded-panel bg-beige p-10">
        <p className="font-display text-3xl">Thank you.</p>
        <p className="mt-3 text-chocolate/70">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={action} className="grid gap-5 sm:grid-cols-2">
      <label className="grid gap-2 text-sm">
        Name
        <input name="name" required autoComplete="name" className={field} />
      </label>
      <label className="grid gap-2 text-sm">
        Email
        <input name="email" type="email" required autoComplete="email" className={field} />
      </label>
      <label className="grid gap-2 text-sm sm:col-span-2">
        Message
        <textarea name="message" required rows={6} className={field} />
      </label>
      {state && !state.ok && (
        <p role="alert" className="text-sm text-wine sm:col-span-2">
          {state.message}
        </p>
      )}
      <div className="sm:col-span-2">
        <Button type="submit" disabled={pending} arrow>
          {pending ? "Sending…" : "Send message"}
        </Button>
      </div>
    </form>
  );
}
