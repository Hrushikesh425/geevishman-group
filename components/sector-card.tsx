import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Sector } from "@/lib/data";

export function SectorCard({ sector }: { sector: Sector }) {
  const Icon = sector.icon;
  return (
    <article data-cinematic-card className="surface-card card-depth shine-border group flex h-full flex-col overflow-hidden">
      <div className="relative h-32 overflow-hidden bg-[#EAF2FF]">
        <Image src={sector.image} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" quality={75} className="object-cover" />
        <div className="absolute inset-0" style={{ background: `linear-gradient(115deg, ${sector.accent}E6 0%, ${sector.accent}73 100%)` }} />
        <div className="absolute -right-8 -top-10 h-36 w-36 rounded-full border-[18px] border-white/10" />
        <div className="absolute -bottom-10 left-12 h-28 w-28 rounded-full border-[13px] border-white/10" />
        <div className="relative z-10 flex h-full items-end justify-between p-5 text-white">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/20 bg-white/15 backdrop-blur"><Icon className="h-5 w-5" aria-hidden="true" /></span>
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-white/70">Division</span>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-lg font-bold tracking-[-0.03em] text-[#102A43]">{sector.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-6 text-[#52677D]">{sector.shortDescription}</p>
            <Link className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#0B3D91]" href={`/services/${sector.slug}`}>Explore service <span className="sr-only">for {sector.name.replace(" Sector", "")}</span><ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></Link>
      </div>
    </article>
  );
}
