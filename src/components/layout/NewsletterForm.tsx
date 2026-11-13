"use client";

import { useActionState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { subscribe } from "@/app/actions";

export default function NewsletterForm() {
  const [state, action, pending] = useActionState(subscribe, null);

  return (
    <div>
      <form action={action} className="flex border-b border-ivory/30 focus-within:border-gold">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          placeholder="Your email address"
          autoComplete="email"
          className="h-14 flex-1 bg-transparent text-base text-ivory outline-none placeholder:text-ivory/40"
        />
        <button
          type="submit"
          disabled={pending}
          className="group inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.2em] text-gold disabled:opacity-50"
        >
          {pending ? "Subscribing…" : "Subscribe"}
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.5} aria-hidden />
        </button>
      </form>
      <AnimatePresence>
        {state && (
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            role="status"
            className={`mt-3 text-sm ${state.ok ? "text-gold" : "text-ivory/80"}`}
          >
            {state.message}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
