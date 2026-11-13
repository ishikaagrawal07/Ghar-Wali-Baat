import Image from "next/image";
import Link from "next/link";

// Official logo, with the white background removed (public/brand/logo/*).
// "light" swaps the brown wordmark for ivory, for use on maroon/dark surfaces.
export default function Logo({
  tone = "dark",
  className = "h-11 w-auto",
  preload = false,
}: {
  tone?: "dark" | "light";
  className?: string;
  preload?: boolean;
}) {
  return (
    <Link href="/" aria-label="Gharwali बात — home" className="inline-flex shrink-0">
      <Image
        src={tone === "light" ? "/brand/logo/logo-light.png" : "/brand/logo/logo-dark.png"}
        alt="Gharwali बात"
        width={1427}
        height={645}
        preload={preload}
        sizes="200px"
        className={className}
      />
    </Link>
  );
}
