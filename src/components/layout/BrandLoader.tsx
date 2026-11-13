import Image from "next/image";
import { site } from "@/data/site";
import { Motif } from "@/components/icons/brand";

// First-visit loading screen. Pure CSS (see .brand-loader in globals.css): it plays once,
// lifts away after ~1.3s, and is skipped for the rest of the session.
export default function BrandLoader() {
  return (
    <div className="brand-loader" aria-hidden>
      <div className="relative flex h-44 w-44 items-center justify-center">
        <Motif className="brand-loader__ring absolute inset-0 h-full w-full text-gold/70" />
        <Image
          src="/brand/logo/emblem-light.png"
          alt=""
          width={584}
          height={303}
          preload
          sizes="96px"
          className="brand-loader__mark relative h-auto w-24"
        />
      </div>
      <p lang="hi" className="brand-loader__tagline font-hindi text-lg text-ivory/85">
        {site.tagline}
      </p>
    </div>
  );
}
