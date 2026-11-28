import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export function SectionHeading({ eyebrow, title, description, align = "left", linkHref, linkLabel }: { eyebrow?: string; title: string; description?: string; align?: "left" | "center"; linkHref?: string; linkLabel?: string }) {
  return (
    <div className={`${align === "center" ? "mx-auto text-center" : ""} max-w-[720px]`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 data-cinematic-heading className="heading-display mt-4 text-3xl leading-[1.08] sm:text-4xl lg:text-[42px]">{title}</h2>
      {description && <p className="body-lead mt-4 max-w-[650px]">{description}</p>}
      {linkHref && linkLabel && <Link className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#0B3D91]" href={linkHref}>{linkLabel}<ArrowUpRight className="h-4 w-4 transition-transform hover:translate-x-1" aria-hidden="true" /></Link>}
    </div>
  );
}
