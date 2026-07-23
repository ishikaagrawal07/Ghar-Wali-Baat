import { ReactNode } from "react";
import Container from "./Container";

export default function Section({
  id,
  children,
  className = "",
  bg = "cream",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  bg?: "cream" | "white";
}) {
  return (
    <section
      id={id}
      className={`py-16 md:py-20 lg:py-30 ${
        bg === "white" ? "bg-white" : "bg-cream"
      } ${className}`}
    >
      <Container>{children}</Container>
    </section>
  );
}
