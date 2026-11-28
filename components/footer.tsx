import Link from "next/link";
import Image from "next/image";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { sectors } from "@/lib/data";
import { SITE_ADDRESS, SITE_EMAIL, SITE_MAP_URL, SITE_NAME, SITE_PHONES } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-[#E6ECF3] bg-[#F8FAFC]">
      <div className="container-shell py-14 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3" aria-label={`${SITE_NAME} home`}>
              <Image className="h-auto w-[174px]" src="/brand/geevishman-horizontal.png" alt={SITE_NAME} width={556} height={205} />
            </Link>
            <p className="mt-5 max-w-[320px] text-sm leading-6 text-[#6C7F93]">{SITE_NAME} is a diversified Indian business group building practical, future-ready value across technology, industry, communities, and commerce.</p>
            <div className="mt-6 flex items-center gap-2">
              <a className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE6F2] bg-white text-[#0B3D91] transition hover:-translate-y-0.5 hover:border-[#0B3D91]" href="https://www.linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin className="h-4 w-4" /></a>
              <a className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE6F2] bg-white text-[#0B3D91] transition hover:-translate-y-0.5 hover:border-[#0B3D91]" href="https://www.instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram className="h-4 w-4" /></a>
              <a className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE6F2] bg-white text-[#0B3D91] transition hover:-translate-y-0.5 hover:border-[#0B3D91]" href="https://www.facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook className="h-4 w-4" /></a>
            </div>
          </div>

          <div>
            <h2 className="text-sm font-bold text-[#102A43]">Company</h2>
            <div className="mt-4 flex flex-col gap-3 text-sm text-[#6C7F93]">
              <Link className="footer-link transition hover:text-[#0B3D91]" href="/">Home</Link>
              <Link className="footer-link transition hover:text-[#0B3D91]" href="/about">About Geevishman</Link>
              <Link className="footer-link transition hover:text-[#0B3D91]" href="/insights">Insights</Link>
              <Link className="footer-link transition hover:text-[#0B3D91]" href="/sectors/it">IT Sector</Link>
              <Link className="footer-link transition hover:text-[#0B3D91]" href="/contact">Contact Us</Link>
            </div>
          </div>

          <div>
            <h2 className="text-sm font-bold text-[#102A43]">Sectors</h2>
            <div className="mt-4 grid grid-cols-1 gap-3 text-sm text-[#6C7F93]">
              {sectors.slice(0, 5).map((sector) => <Link key={sector.slug} className="transition hover:text-[#0B3D91]" href={`/sectors/${sector.slug}`}>{sector.name.replace(" Sector", "")}</Link>)}
            </div>
          </div>

          <div>
            <h2 className="text-sm font-bold text-[#102A43]">Let&apos;s connect</h2>
            <div className="mt-4 flex flex-col gap-3 text-sm text-[#6C7F93]">
              <a className="flex items-start gap-2 transition hover:text-[#0B3D91]" href={SITE_MAP_URL} target="_blank" rel="noreferrer"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0E9F6E]" />{SITE_ADDRESS}</a>
              {SITE_PHONES.map((phone) => <a key={phone.href} className="flex items-center gap-2 transition hover:text-[#0B3D91]" href={phone.href}><Phone className="h-4 w-4 shrink-0 text-[#0E9F6E]" />{phone.label}</a>)}
              <a className="flex items-center gap-2 transition hover:text-[#0B3D91]" href={`mailto:${SITE_EMAIL}`}><Mail className="h-4 w-4 shrink-0 text-[#0E9F6E]" />{SITE_EMAIL}</a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-[#E1E8F0] pt-6 text-xs text-[#7A8CA0] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE_NAME}. All rights reserved.</p>
          <div className="flex gap-5"><Link className="transition hover:text-[#0B3D91]" href="/privacy">Privacy Policy</Link><Link className="transition hover:text-[#0B3D91]" href="/terms">Terms of Use</Link></div>
        </div>
      </div>
    </footer>
  );
}
