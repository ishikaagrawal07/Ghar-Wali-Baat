export default function TestimonialCard({
  quote,
  name,
  location,
}: {
  quote: string;
  name: string;
  location: string;
}) {
  return (
    <div className="rounded-card bg-white p-8 shadow-sm">
      <p className="font-heading text-lg leading-relaxed italic text-brown">
        &ldquo;{quote}&rdquo;
      </p>
      <p className="mt-6 font-body text-sm font-medium text-text/80">
        {name}
        <span className="ml-2 font-normal text-text/50">{location}</span>
      </p>
    </div>
  );
}
