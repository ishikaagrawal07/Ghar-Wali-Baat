import Image from "next/image";

export default function StoryBlock({
  eyebrow,
  heading,
  paragraphs,
  reverse = false,
  image,
  imageAlt,
  imageFit = "cover",
}: {
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  reverse?: boolean;
  image?: string;
  imageAlt?: string;
  imageFit?: "cover" | "contain";
}) {
  return (
    <div
      className={`flex flex-col items-center gap-12 lg:flex-row ${
        reverse ? "lg:flex-row-reverse" : ""
      }`}
    >
      <div className="relative aspect-4/3 w-full flex-1 overflow-hidden rounded-panel border border-brown/10 bg-brown/5">
        {image ? (
          <Image
            src={image}
            alt={imageAlt ?? heading}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className={imageFit === "contain" ? "object-contain p-10" : "object-cover"}
          />
        ) : (
          // Placeholder for real kitchen/recipe photography per docs/06-photography.md — flat tone only, no gradients per brand rules
          <div className="flex h-full w-full items-center justify-center">
            <span className="font-body text-xs uppercase tracking-[0.2em] text-brown/40">
              Photography coming soon
            </span>
          </div>
        )}
      </div>
      <div className="flex-1 space-y-4">
        <span className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-orange">
          {eyebrow}
        </span>
        <h2 className="font-heading text-4xl font-semibold leading-tight tracking-tight text-brown md:text-5xl">
          {heading}
        </h2>
        {paragraphs.map((p) => (
          <p key={p} className="font-body text-base leading-relaxed text-text/80">
            {p}
          </p>
        ))}
      </div>
    </div>
  );
}
