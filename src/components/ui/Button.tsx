import { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "outline";
  size?: "md" | "sm";
  className?: string;
};

const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary: "bg-orange text-white hover:bg-orange/90",
  secondary: "bg-brown text-cream hover:bg-brown/90",
  outline: "bg-transparent text-brown border border-brown hover:bg-brown/5",
};

const sizes: Record<NonNullable<ButtonProps["size"]>, string> = {
  md: "h-14 px-8 text-sm",
  sm: "h-11 px-6 text-xs",
};

export default function Button({
  children,
  href = "#",
  variant = "primary",
  size = "md",
  className = "",
}: ButtonProps) {
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center rounded-card font-body font-medium tracking-wide shadow-sm transition-colors duration-200 ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </a>
  );
}
