import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowRight, ChevronDown, Mail, Phone, Sparkles, X } from "lucide-react";
import { sectors } from "@/lib/data";
import { SITE_BRAND_NAME, SITE_EMAIL, SITE_PHONES } from "@/lib/site";

export const metadata: Metadata = {
  title: "Menu Mockups | Geevishman",
  description: "Internal menu design preview options.",
  robots: { index: false, follow: false },
};

type MenuOptionProps = {
  number: string;
  title: string;
  badge?: string;
  summary: string;
  bestFor: string;
  pros: string[];
  children: ReactNode;
};

const sectorGroups = [
  { title: "Technology & Creative", slugs: ["it", "graphic-design"] },
  { title: "Industry & Infrastructure", slugs: ["printing-offset", "engineering-contracting", "infrastructure"] },
  { title: "Education & Agriculture", slugs: ["education", "agriculture"] },
  { title: "Trade & Logistics", slugs: ["import-export", "shipping-logistics"] },
];

function PreviewLogo({ width = "w-[150px]" }: { width?: string }) {
  return <Image src="/brand/geevishman-horizontal.png" alt={SITE_BRAND_NAME} width={556} height={205} className={`h-auto ${width}`} />;
}

function NavItem({ label, active = false, down = false }: { label: string; active?: boolean; down?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-1.5 text-[12px] font-bold ${active ? "text-[#0B3D91]" : "text-[#52677D]"}`}>
      {label}
      {down && <ChevronDown className="h-3 w-3" aria-hidden="true" />}
    </span>
  );
}

function PrimaryPill({ label = "Contact Us" }: { label?: string }) {
  return <span className="inline-flex min-h-9 items-center justify-center rounded-full bg-[#0B3D91] px-4 text-[11px] font-bold text-white">{label}</span>;
}

function MenuOption({ number, title, badge, summary, bestFor, pros, children }: MenuOptionProps) {
  return (
    <section className="rounded-[32px] border border-[#DDE7F2] bg-white p-5 shadow-[0_14px_36px_rgba(15,43,75,0.06)] sm:p-7">
      <header className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-[720px]">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#EEF4FE] text-xs font-bold text-[#0B3D91]">{number}</span>
            <h2 className="text-2xl font-bold tracking-[-0.04em] text-[#102A43]">{title}</h2>
            {badge && <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E7F8F1] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#087A55]"><Sparkles className="h-3 w-3" aria-hidden="true" />{badge}</span>}
          </div>
          <p className="mt-3 text-sm leading-6 text-[#6C7F93]">{summary}</p>
        </div>
        <div className="rounded-2xl border border-[#DCE7F3] bg-[#F8FAFC] p-4 text-xs leading-5 text-[#52677D] lg:max-w-[260px]"><span className="font-bold text-[#0B3D91]">Best for:</span> {bestFor}</div>
      </header>
      <div className="mt-8">{children}</div>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {pros.map((pro) => <div key={pro} className="flex gap-3 rounded-2xl bg-[#F8FAFC] p-4 text-xs leading-5 text-[#52677D]"><ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0E9F6E]" aria-hidden="true" />{pro}</div>)}
      </div>
    </section>
  );
}

function MinimalMenu() {
  return (
    <div className="rounded-[24px] border border-[#DCE6F2] bg-white p-3 shadow-sm">
      <div className="flex h-16 items-center justify-between rounded-2xl border border-[#E7EDF4] bg-white px-4">
        <PreviewLogo />
        <div className="flex items-center gap-6">
          <NavItem label="Home" />
          <NavItem label="About" />
          <NavItem label="Sectors" down />
          <NavItem label="Insights" />
          <PrimaryPill />
        </div>
      </div>
    </div>
  );
}

function MegaMenu() {
  return (
    <div className="overflow-hidden rounded-[24px] border border-[#DCE6F2] bg-white shadow-sm">
      <div className="flex h-9 items-center justify-between bg-[#0B3D91] px-4 text-[10px] font-semibold text-white/75">
        <span className="inline-flex items-center gap-2"><Phone className="h-3 w-3" aria-hidden="true" />{SITE_PHONES[0].label}</span>
        <span className="inline-flex items-center gap-2"><Mail className="h-3 w-3" aria-hidden="true" />{SITE_EMAIL}</span>
      </div>
      <div className="flex h-16 items-center justify-between border-b border-[#E7EDF4] px-4">
        <PreviewLogo />
        <div className="flex items-center gap-6">
          <NavItem label="Home" />
          <NavItem label="About" />
          <NavItem label="Sectors" active down />
          <NavItem label="Insights" />
          <PrimaryPill />
        </div>
      </div>
      <div className="grid gap-3 bg-[#F8FAFC] p-4 sm:grid-cols-2 lg:grid-cols-4">
        {sectorGroups.map((group) => (
          <div key={group.title} className="rounded-2xl border border-[#E1E8F0] bg-white p-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#0E9F6E]">{group.title}</p>
            <div className="mt-3 space-y-2">
              {group.slugs.map((slug) => {
                const sector = sectors.find((item) => item.slug === slug);
                if (!sector) return null;
                const Icon = sector.icon;
                return <div key={slug} className="flex items-center gap-2 text-[11px] font-semibold text-[#52677D]"><Icon className="h-3.5 w-3.5 text-[#0B3D91]" aria-hidden="true" />{sector.name.replace(" Sector", "")}</div>;
              })}
            </div>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between border-t border-[#E7EDF4] bg-white px-4 py-3 text-[11px] font-bold text-[#0B3D91]"><span>View all sectors</span><ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></div>
    </div>
  );
}

function PreviewLabel({ children }: { children: ReactNode }) {
  return <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.14em] text-[#7A8CA0]">{children}</p>;
}

function MegaMenuMobile() {
  return (
    <div className="relative mx-auto h-[540px] w-[292px] overflow-hidden rounded-[38px] border-[8px] border-[#102A43] bg-white shadow-[0_18px_45px_rgba(15,43,75,0.2)]">
      <div className="flex h-9 items-center justify-between bg-[#0B3D91] px-3 text-[8px] font-semibold text-white/75">
        <span className="inline-flex items-center gap-1"><Phone className="h-2.5 w-2.5" aria-hidden="true" />{SITE_PHONES[0].label}</span>
        <span className="inline-flex items-center gap-1"><Mail className="h-2.5 w-2.5" aria-hidden="true" />Email</span>
      </div>
      <div className="flex h-14 items-center justify-between border-b border-[#E7EDF4] px-3">
        <PreviewLogo width="w-[100px]" />
        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#DCE6F2] text-[#0B3D91]"><X className="h-4 w-4" aria-hidden="true" /></span>
      </div>
      <div className="h-[calc(100%-104px)] overflow-y-auto px-3 py-3">
        <div className="rounded-xl bg-[#F0F5FD] px-3 py-2 text-[11px] font-bold text-[#0B3D91]">Home</div>
        <div className="px-3 py-2 text-[11px] font-semibold text-[#52677D]">About</div>
        <div className="rounded-2xl border border-[#DCE7F3] bg-white p-3">
          <div className="flex items-center justify-between text-[11px] font-bold text-[#0B3D91]"><span>Sectors</span><ChevronDown className="h-3.5 w-3.5" aria-hidden="true" /></div>
          <div className="mt-3 space-y-2.5">
            {sectorGroups.map((group) => (
              <div key={group.title}>
                <p className="text-[8px] font-bold uppercase tracking-[0.12em] text-[#0E9F6E]">{group.title}</p>
                <div className="mt-1.5 grid grid-cols-2 gap-1">
                  {group.slugs.map((slug) => {
                    const sector = sectors.find((item) => item.slug === slug);
                    if (!sector) return null;
                    return <div key={slug} className="truncate rounded-lg bg-[#F8FAFC] px-2 py-1.5 text-[8px] font-semibold text-[#52677D]">{sector.name.replace(" Sector", "")}</div>;
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="px-3 py-2 text-[11px] font-semibold text-[#52677D]">Insights</div>
        <div className="mt-2 flex min-h-10 items-center justify-center rounded-full bg-[#0B3D91] text-[10px] font-bold text-white">Contact Us</div>
        <div className="mt-3 rounded-xl bg-[#E7F8F1] px-3 py-2 text-[9px] leading-4 text-[#087A55]">Need guidance? Call {SITE_PHONES[0].label}</div>
      </div>
    </div>
  );
}

function UtilityMenu() {
  return (
    <div className="overflow-hidden rounded-[24px] border border-[#DCE6F2] bg-white shadow-sm">
      <div className="flex h-10 items-center justify-between bg-[#102A43] px-4 text-[10px] font-semibold text-white/75">
        <span className="inline-flex items-center gap-2"><Phone className="h-3 w-3" aria-hidden="true" />Call {SITE_PHONES[0].label}</span>
        <span className="inline-flex items-center gap-2"><Mail className="h-3 w-3" aria-hidden="true" />{SITE_EMAIL}</span>
      </div>
      <div className="flex h-[72px] items-center justify-between border-b border-[#E7EDF4] bg-white px-4">
        <PreviewLogo width="w-[140px]" />
        <div className="flex items-center gap-6">
          <NavItem label="Home" />
          <NavItem label="About" />
          <NavItem label="Sectors" down />
          <NavItem label="Insights" />
        </div>
        <span className="inline-flex min-h-9 items-center gap-2 rounded-full border border-[#0E9F6E] px-4 text-[11px] font-bold text-[#087A55]"><Phone className="h-3.5 w-3.5" aria-hidden="true" />Call Now</span>
      </div>
      <div className="flex items-center justify-between bg-[#F2F7FF] px-4 py-3 text-[11px] font-semibold text-[#52677D]"><span>Thane, Maharashtra</span><span>IT • Printing • Education • Logistics • Infrastructure</span></div>
    </div>
  );
}

function DrawerMenu() {
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
      <div className="flex h-16 items-center justify-between rounded-[24px] border border-[#DCE6F2] bg-white px-4 shadow-sm">
        <PreviewLogo />
        <div className="flex items-center gap-6">
          <NavItem label="Home" />
          <NavItem label="About" />
          <NavItem label="Sectors" />
          <NavItem label="Insights" />
          <PrimaryPill />
        </div>
      </div>
      <div className="relative mx-auto h-[540px] w-[292px] overflow-hidden rounded-[38px] border-[8px] border-[#102A43] bg-white shadow-[0_18px_45px_rgba(15,43,75,0.2)]">
        <div className="flex h-16 items-center justify-between border-b border-[#E7EDF4] px-4">
          <PreviewLogo width="w-[105px]" />
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#DCE6F2] text-[#0B3D91]"><X className="h-4 w-4" aria-hidden="true" /></span>
        </div>
        <div className="space-y-1 p-4">
          <div className="rounded-xl bg-[#F0F5FD] px-3 py-2.5 text-xs font-bold text-[#0B3D91]">Home</div>
          <div className="px-3 py-2.5 text-xs font-semibold text-[#52677D]">About</div>
          <div className="rounded-xl border border-[#E1E8F0] bg-[#FBFCFE] p-3">
            <div className="flex items-center justify-between text-xs font-bold text-[#0B3D91]"><span>Sectors</span><ChevronDown className="h-3.5 w-3.5" aria-hidden="true" /></div>
            <div className="mt-3 grid gap-1.5">
              {sectors.slice(0, 5).map((sector) => <div key={sector.slug} className="rounded-lg bg-white px-2.5 py-2 text-[10px] font-semibold text-[#52677D]">{sector.name}</div>)}
            </div>
          </div>
          <div className="px-3 py-2.5 text-xs font-semibold text-[#52677D]">Insights</div>
          <div className="mt-3 flex min-h-11 items-center justify-center rounded-full bg-[#0B3D91] text-[11px] font-bold text-white">Contact Us</div>
        </div>
        <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-[#E7F8F1] p-3 text-[10px] leading-5 text-[#087A55]">Need guidance? Call {SITE_PHONES[0].label}</div>
      </div>
    </div>
  );
}

function MockUtilityBar() {
  return (
    <div className="flex h-9 items-center justify-between bg-[#0B3D91] px-4 text-[10px] font-semibold text-white/75">
      <span className="inline-flex items-center gap-2"><Phone className="h-3 w-3" aria-hidden="true" />{SITE_PHONES[0].label}</span>
      <span className="inline-flex items-center gap-2"><Mail className="h-3 w-3" aria-hidden="true" />{SITE_EMAIL}</span>
    </div>
  );
}

function MockNavRow() {
  return (
    <div className="flex h-16 items-center justify-between border-b border-[#E7EDF4] px-4">
      <PreviewLogo />
      <div className="flex items-center gap-6">
        <NavItem label="Home" />
        <NavItem label="About" />
        <NavItem label="Sectors" active down />
        <NavItem label="Insights" />
        <PrimaryPill />
      </div>
    </div>
  );
}

function FullWidthMegaVariant() {
  return (
    <div className="overflow-hidden rounded-[24px] border border-[#DCE6F2] bg-white shadow-sm">
      <MockUtilityBar />
      <MockNavRow />
      <div className="border-b border-[#DDE7F2] bg-white">
        <div className="mx-auto max-w-[1100px] px-4 py-5">
          <div className="grid gap-3 lg:grid-cols-[1fr_230px]">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {sectorGroups.map((group) => (
                <div key={group.title} className="rounded-2xl border border-[#E1E8F0] bg-[#F8FAFC] p-3">
                  <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-[#0E9F6E]">{group.title}</p>
                  <div className="mt-2 grid gap-1">
                    {group.slugs.map((slug) => {
                      const sector = sectors.find((item) => item.slug === slug);
                      if (!sector) return null;
                      return <span key={slug} className="truncate text-[10px] font-semibold text-[#52677D]">{sector.name.replace(" Sector", "")}</span>;
                    })}
                  </div>
                </div>
              ))}
            </div>
            <div className="hidden rounded-2xl bg-[#0B3D91] p-4 text-white lg:block">
              <span className="text-[9px] font-bold uppercase tracking-[0.12em] text-[#A9E5CB]">Need guidance?</span>
              <p className="mt-3 text-base font-semibold leading-6">Not sure which division fits?</p>
              <p className="mt-2 text-[10px] leading-4 text-white/65">Tell us your goal and we will point you to the right starting point.</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-[10px] font-bold">Talk to our team <ArrowRight className="h-3 w-3" aria-hidden="true" /></span>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-[#E7EDF4] pt-3 text-[10px] font-bold text-[#0B3D91]"><span>Explore all divisions</span><span className="inline-flex items-center gap-1.5">Need guidance? Talk to us <ArrowRight className="h-3 w-3" aria-hidden="true" /></span></div>
        </div>
      </div>
      <div className="h-16 bg-[#072B67]/10" />
    </div>
  );
}

function FeatureLedMegaVariant() {
  return (
    <div className="overflow-hidden rounded-[24px] border border-[#DCE6F2] bg-white shadow-sm">
      <MockUtilityBar />
      <MockNavRow />
      <div className="border-b border-[#DDE7F2] bg-white px-4 py-5">
        <div className="grid gap-4 lg:grid-cols-[260px_1fr]">
          <div className="relative min-h-[220px] overflow-hidden rounded-2xl">
            <Image src="/sector-images/it.jpg" alt="" fill sizes="260px" quality={75} className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071F45]/90 via-[#071F45]/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-4 text-white"><span className="text-[9px] font-bold uppercase tracking-[0.12em] text-[#A9E5CB]">Featured division</span><p className="mt-2 text-lg font-bold leading-6">IT Sector</p><p className="mt-1 text-[10px] text-white/70">AI infrastructure, software, and digital transformation.</p></div>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#0E9F6E]">All divisions</p>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {sectors.map((sector) => {
                const Icon = sector.icon;
                return <div key={sector.slug} className="flex min-h-11 items-center gap-2 rounded-xl border border-[#E5ECF3] bg-[#FBFCFE] px-3"><Icon className="h-3.5 w-3.5 shrink-0 text-[#0B3D91]" aria-hidden="true" /><span className="truncate text-[10px] font-semibold text-[#52677D]">{sector.name.replace(" Sector", "")}</span></div>;
              })}
            </div>
            <div className="mt-4 flex items-center justify-between rounded-xl bg-[#F2F7FF] px-3 py-2 text-[10px] font-semibold text-[#52677D]"><span>Popular: IT • Printing • Logistics</span><span className="font-bold text-[#0B3D91]">View all</span></div>
          </div>
        </div>
      </div>
      <div className="h-16 bg-[#072B67]/10" />
    </div>
  );
}

function TabbedMegaVariant() {
  const tabs = ["All sectors", "Technology", "Industry", "Trade"];
  const activeSectorSlugs = ["it", "graphic-design", "printing-offset", "engineering-contracting"];
  return (
    <div className="overflow-hidden rounded-[24px] border border-[#DCE6F2] bg-white shadow-sm">
      <MockUtilityBar />
      <MockNavRow />
      <div className="border-b border-[#DDE7F2] bg-white px-4 py-5">
        <div className="flex flex-wrap gap-2 border-b border-[#E7EDF4] pb-3">
          {tabs.map((tab, index) => <span key={tab} className={`rounded-full px-3 py-1.5 text-[10px] font-bold ${index === 0 ? "bg-[#0B3D91] text-white" : "bg-[#F2F7FF] text-[#52677D]"}`}>{tab}</span>)}
        </div>
        <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_230px]">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {activeSectorSlugs.map((slug) => {
              const sector = sectors.find((item) => item.slug === slug);
              if (!sector) return null;
              const Icon = sector.icon;
              return <div key={slug} className="flex items-center gap-2 rounded-xl border border-[#E5ECF3] bg-[#FBFCFE] px-3 py-3"><Icon className="h-3.5 w-3.5 text-[#0B3D91]" aria-hidden="true" /><span className="truncate text-[10px] font-semibold text-[#52677D]">{sector.name.replace(" Sector", "")}</span></div>;
            })}
          </div>
          <div className="rounded-2xl border border-[#DCE7F3] bg-[#F8FAFC] p-4"><p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#0E9F6E]">Quick links</p><div className="mt-3 grid gap-2 text-[10px] font-semibold text-[#52677D]"><span>All sectors</span><span>Case studies</span><span>Talk to our team</span><span>Request a consultation</span></div></div>
        </div>
      </div>
      <div className="h-16 bg-[#072B67]/10" />
    </div>
  );
}

export default function MenuMockupsPage() {
  return (
    <main className="min-h-screen bg-[#F8FAFC]">
      <section className="container-shell py-12 sm:py-16">
        <div className="max-w-[820px]">
          <span className="eyebrow"><span className="h-1.5 w-1.5 rounded-full bg-[#0E9F6E]" /> Internal preview</span>
          <h1 className="heading-display mt-6 text-4xl leading-[1.03] sm:text-6xl">Menu system <span className="text-[#0B3D91]">options</span></h1>
          <p className="body-lead mt-6">Menu directions and full-width mega menu layout variants for {SITE_BRAND_NAME}. Review the desktop and mobile views, then choose the structure you want implemented.</p>
        </div>

        <div className="mt-12 space-y-8">
          <MenuOption number="01" title="Minimal Sticky" summary="A clean, compact header with a small sectors dropdown. Fast and familiar." bestFor="Clean brand-first sites with few top-level decisions." pros={["Lowest visual noise", "Fast scanning", "Easy mobile adaptation"]}>
            <MinimalMenu />
          </MenuOption>

          <MenuOption number="02" title="Mega Menu With Utility Bar" badge="Approved" summary="A utility strip for contact details, sticky navigation, a full-width grouped sectors mega menu, and a matching mobile drawer." bestFor="Multi-sector groups that need visibility for every division." pros={["Full-width sector visibility", "Builds trust with visible NAP", "Mobile drawer included"]}>
            <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
              <div>
                <PreviewLabel>Desktop view</PreviewLabel>
                <MegaMenu />
              </div>
              <div>
                <PreviewLabel>Mobile view</PreviewLabel>
                <MegaMenuMobile />
              </div>
            </div>
          </MenuOption>

          <MenuOption number="03" title="Local Utility First" summary="A darker utility bar with phone and email first, followed by the main navigation and a local-area signal." bestFor="Local lead generation and phone-first enquiries." pros={["Phone number always visible", "Strong local Thane signal", "Clear call action"]}>
            <UtilityMenu />
          </MenuOption>

          <MenuOption number="04" title="Mobile Drawer First" summary="A compact desktop header paired with a mobile drawer that expands sectors. Good if mobile is the primary experience." bestFor="Mobile-heavy audiences and simplified desktop navigation." pros={["Excellent mobile clarity", "Room for sector expansion", "Keeps desktop uncluttered"]}>
            <DrawerMenu />
          </MenuOption>

          <MenuOption number="05" title="Mega Variant: Full-Width Category Grid" badge="Live" summary="The approved mega menu expanded across the full desktop width with grouped sectors and a guidance panel." bestFor="Showing every division at once without hiding anything behind extra clicks." pros={["Uses the full desktop canvas", "All nine sectors visible", "Guidance panel for undecided visitors"]}>
            <FullWidthMegaVariant />
          </MenuOption>

          <MenuOption number="06" title="Mega Variant: Feature-Led" summary="A visual feature card pairs with a compact all-divisions list. Better for promoting one priority sector." bestFor="Campaign-led navigation where one sector needs emphasis." pros={["Strong visual hierarchy", "Image-led storytelling", "Still exposes all divisions"]}>
            <FeatureLedMegaVariant />
          </MenuOption>

          <MenuOption number="07" title="Mega Variant: Tabbed Directory" summary="Tabs organise sectors by theme with a quick-links panel. Reduces visual density while keeping choice." bestFor="Groups that want a cleaner panel with fewer items shown at once." pros={["Lower visual density", "Clear category switching", "Quick links stay nearby"]}>
            <TabbedMegaVariant />
          </MenuOption>
        </div>
      </section>
    </main>
  );
}
