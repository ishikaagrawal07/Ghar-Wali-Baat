import { LucideIcon } from "lucide-react";

export default function FeatureCard({
  icon: Icon,
  title,
  description,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-card bg-white p-8 shadow-sm transition-shadow duration-200 hover:shadow-md">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-orange/10 ring-1 ring-orange/15">
        <Icon className="h-6 w-6 text-orange" strokeWidth={1.5} />
      </div>
      <h3 className="mt-6 font-heading text-xl font-semibold tracking-tight text-brown">
        {title}
      </h3>
      <p className="mt-3 font-body text-sm leading-relaxed text-text/75">
        {description}
      </p>
    </div>
  );
}
