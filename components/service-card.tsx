import { ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";
import type { ServiceItem } from "@/lib/data";

export function ServiceCard({ service, compact = false }: { service: ServiceItem; compact?: boolean }) {
  const Icon = service.icon;
  return (
    <article className="surface-card group flex h-full flex-col p-4 sm:p-5">
      <div className="flex items-start justify-between gap-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#EEF4FE] text-[#0B3D91]"><Icon className="h-5 w-5" aria-hidden="true" /></span>
        <span className="rounded-full bg-[#EEF4FE] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#0B3D91]">Capability</span>
      </div>
      <h3 className="mt-4 text-xl font-bold tracking-[-0.04em] text-[#102A43]">{service.title}</h3>
      <p className="mt-2 text-sm leading-6 text-[#52677D]">{service.description}</p>
      <ul className={`mt-4 space-y-2 ${compact ? "max-h-32 overflow-hidden" : ""}`}>
        {service.bullets.map((bullet) => <li key={bullet} className="flex items-start gap-2 text-sm leading-5 text-[#52677D]"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#08734F]" aria-hidden="true" /><span>{bullet}</span></li>)}
      </ul>
      <Link href="/contact" className="mt-5 inline-flex items-center gap-1.5 text-left text-sm font-bold text-[#0B3D91]">Learn More <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></Link>
    </article>
  );
}
