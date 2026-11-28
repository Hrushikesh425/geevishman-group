import { SectorHero } from "@/components/sector-hero";
import { SectorPageSections } from "@/components/sector-page-sections";
import type { Sector } from "@/lib/data";

export function StandardSectorPage({ sector }: { sector: Sector }) {
  return (
    <div className={`sector-page sector-page-${sector.slug}`} data-sector={sector.slug}>
      <SectorHero sector={sector} />
      <div className="sticky top-[76px] z-30 border-b border-[#DDE7F2] bg-white/90 backdrop-blur-xl">
        <div className="container-shell flex items-center gap-5 overflow-x-auto py-3 text-[10px] font-bold uppercase tracking-[0.13em] text-[#7A8CA0]">
          <a className="shrink-0 transition hover:text-[#0B3D91]" href="#vision-mission">Vision & Mission</a>
          <a className="shrink-0 transition hover:text-[#0B3D91]" href="#problem-solution">Problems</a>
          <a className="shrink-0 transition hover:text-[#0B3D91]" href="#services-stack">Services</a>
          <a className="shrink-0 transition hover:text-[#0B3D91]" href="#clients">Clients</a>
          <a className="shrink-0 transition hover:text-[#0B3D91]" href="#timeline">How we work</a>
          <a className="shrink-0 transition hover:text-[#0B3D91]" href="#faq">FAQ</a>
        </div>
      </div>
      <SectorPageSections sector={sector} />
    </div>
  );
}
