import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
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
            <p className="mt-5 max-w-[320px] text-sm leading-6 text-[#52677D]">{SITE_NAME} is a Thane-based business services group formed in 2026, supporting work across nine service areas.</p>
          </div>

          <div>
            <h2 className="text-sm font-bold text-[#102A43]">Company</h2>
            <div className="mt-3 flex flex-col text-sm text-[#52677D]">
              <Link className="footer-link inline-flex min-h-9 items-center transition hover:text-[#0B3D91]" href="/">Home</Link>
              <Link className="footer-link inline-flex min-h-9 items-center transition hover:text-[#0B3D91]" href="/about">About Geevishman</Link>
              <Link className="footer-link inline-flex min-h-9 items-center transition hover:text-[#0B3D91]" href="/insights">Insights</Link>
              <Link className="footer-link inline-flex min-h-9 items-center transition hover:text-[#0B3D91]" href="/services/it">IT Services</Link>
              <Link className="footer-link inline-flex min-h-9 items-center transition hover:text-[#0B3D91]" href="/contact">Contact Us</Link>
            </div>
          </div>

          <div>
            <h2 className="text-sm font-bold text-[#102A43]">Services</h2>
            <div className="mt-3 grid grid-cols-1 text-sm text-[#52677D]">
              {sectors.map((sector) => (
                <Link key={sector.slug} className="inline-flex min-h-9 items-center transition hover:text-[#0B3D91]" href={`/services/${sector.slug}`}>{sector.name.replace(" Sector", "")}</Link>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-sm font-bold text-[#102A43]">Let&apos;s connect</h2>
            <div className="mt-3 flex flex-col text-sm text-[#52677D]">
              <a className="flex min-h-11 items-start gap-2 py-1.5 leading-6 transition hover:text-[#0B3D91]" href={SITE_MAP_URL} target="_blank" rel="noreferrer"><MapPin className="mt-1 h-4 w-4 shrink-0 text-[#08734F]" />{SITE_ADDRESS}</a>
              {SITE_PHONES.map((phone) => <a key={phone.href} className="flex min-h-11 items-center gap-2 transition hover:text-[#0B3D91]" href={phone.href}><Phone className="h-4 w-4 shrink-0 text-[#08734F]" />{phone.label}</a>)}
              <a className="flex min-h-11 items-center gap-2 transition hover:text-[#0B3D91]" href={`mailto:${SITE_EMAIL}`}><Mail className="h-4 w-4 shrink-0 text-[#08734F]" />{SITE_EMAIL}</a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-[#E1E8F0] pt-6 text-xs text-[#52677D] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE_NAME}. All rights reserved.</p>
          <div className="flex gap-5"><Link className="inline-flex min-h-9 items-center transition hover:text-[#0B3D91]" href="/privacy">Privacy Policy</Link><Link className="inline-flex min-h-9 items-center transition hover:text-[#0B3D91]" href="/terms">Terms of Use</Link></div>
        </div>
      </div>
    </footer>
  );
}
