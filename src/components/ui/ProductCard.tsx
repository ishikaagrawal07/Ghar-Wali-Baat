import Image from "next/image";

export default function ProductCard({
  name,
  image,
}: {
  name: string;
  image?: string;
}) {
  return (
    <div className="group overflow-hidden rounded-card bg-white shadow-sm transition-shadow duration-200 hover:shadow-md">
      <div className="relative aspect-square overflow-hidden bg-brown/5">
        {image ? (
          <Image
            src={image}
            alt={`${name} — homemade by Gharwali बात`}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          // Placeholder tile — swap for real DSLR-style product photography per docs/06-photography.md
          <div className="flex h-full w-full items-center justify-center transition-transform duration-300 group-hover:scale-[1.03]">
            <span className="font-heading text-lg text-brown/30">{name}</span>
          </div>
        )}
      </div>
      <div className="p-5">
        <h3 className="font-heading text-lg font-semibold tracking-tight text-brown">
          {name}
        </h3>
        <p className="mt-1 font-body text-xs uppercase tracking-[0.15em] text-orange">
          Homemade &middot; Small Batch
        </p>
      </div>
    </div>
  );
}
