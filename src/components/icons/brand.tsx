// Outline brand glyphs (lucide v1 no longer ships brand icons).
type P = { className?: string };

export function InstagramIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className={className} aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  );
}

export function FacebookIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className={className} aria-hidden>
      <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8.5a.5.5 0 0 1 .5-.5Z" strokeLinejoin="round" />
    </svg>
  );
}

export function WhatsAppIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className={className} aria-hidden>
      <path d="M4 20l1.3-4A8 8 0 1 1 8.3 19L4 20Z" strokeLinejoin="round" />
      <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.3-1.8-.9-.8.8a4 4 0 0 1-2.3-2.3l.8-.8-.9-1.8L9 9.5Z" strokeLinejoin="round" />
    </svg>
  );
}

/** Decorative rangoli-style motif used in the hero and loader. */
export function Motif({ className }: P) {
  return (
    <svg viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth={0.75} className={className} aria-hidden>
      <circle cx="60" cy="60" r="56" strokeDasharray="2 5" />
      <circle cx="60" cy="60" r="40" />
      <circle cx="60" cy="60" r="8" />
      {Array.from({ length: 8 }).map((_, i) => (
        <path
          key={i}
          d="M60 20 C 70 34, 70 46, 60 52 C 50 46, 50 34, 60 20 Z"
          transform={`rotate(${i * 45} 60 60)`}
        />
      ))}
    </svg>
  );
}
