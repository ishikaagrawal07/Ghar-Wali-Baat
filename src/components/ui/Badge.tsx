export default function Badge({
  children,
  variant = "olive",
}: {
  children: string;
  variant?: "olive" | "gold";
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-4 py-1.5 font-body text-xs font-medium tracking-wide ${
        variant === "olive"
          ? "border-olive/30 bg-olive/10 text-olive"
          : "border-gold/30 bg-gold/10 text-brown"
      }`}
    >
      {children}
    </span>
  );
}
