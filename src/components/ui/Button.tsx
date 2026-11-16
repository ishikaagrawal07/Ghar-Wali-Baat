import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ReactNode } from "react";

type Variant = "primary" | "light" | "outline" | "outline-light";

const variants: Record<Variant, string> = {
  primary: "bg-maroon text-ivory hover:bg-wine",
  light: "bg-ivory text-maroon hover:bg-beige",
  outline: "border border-chocolate/30 text-chocolate hover:border-maroon hover:text-maroon",
  "outline-light": "border border-ivory/40 text-ivory hover:border-ivory hover:bg-ivory/10",
};

const base =
  "group inline-flex h-13 items-center justify-center gap-3 whitespace-nowrap rounded-card px-5 text-[12px] font-medium uppercase tracking-[0.12em] sm:px-7 sm:text-[13px] sm:tracking-[0.16em] transition-colors duration-300 ease-(--ease-premium) disabled:cursor-not-allowed disabled:opacity-50";

export default function Button({
  children,
  href,
  variant = "primary",
  arrow = false,
  className = "",
  onClick,
  ...rest
}: {
  children: ReactNode;
  href?: string;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
  onClick?: () => void;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children" | "onClick">) {
  const content = (
    <>
      <span>{children}</span>
      {arrow && (
        <ArrowRight
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
          strokeWidth={1.5}
          aria-hidden
        />
      )}
    </>
  );
  const cls = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={cls} onClick={onClick}>
        {content}
      </Link>
    );
  }
  return (
    <button type="button" className={cls} onClick={onClick} {...rest}>
      {content}
    </button>
  );
}
