"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { sectors } from "@/lib/data";

const mobileDrawerId = "mobile-navigation-drawer";
const mobileSectorsId = "mobile-sectors-menu";
const focusableSelector = "a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSectorsOpen, setMobileSectorsOpen] = useState(false);
  const [desktopSectorsOpen, setDesktopSectorsOpen] = useState(false);
  const [desktopSectorsPinned, setDesktopSectorsPinned] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const desktopTriggerRef = useRef<HTMLButtonElement>(null);
  const desktopCloseTimerRef = useRef<number | null>(null);
  const desktopMenuRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const mobileSectorsButtonRef = useRef<HTMLButtonElement>(null);

  const isActive = (path: string) => pathname === path || pathname.startsWith(`${path}/`);
  const sectorsActive = pathname.startsWith("/sectors");

  const closeMobileMenu = (restoreFocus = true) => {
    setMobileOpen(false);
    setMobileSectorsOpen(false);
    if (restoreFocus) {
      window.requestAnimationFrame(() => triggerRef.current?.focus());
    }
  };

  const cancelDesktopClose = () => {
    if (desktopCloseTimerRef.current !== null) {
      window.clearTimeout(desktopCloseTimerRef.current);
      desktopCloseTimerRef.current = null;
    }
  };

  const openDesktopSectors = () => {
    cancelDesktopClose();
    setDesktopSectorsOpen(true);
  };

  const scheduleDesktopClose = () => {
    if (desktopSectorsPinned) return;
    cancelDesktopClose();
    desktopCloseTimerRef.current = window.setTimeout(() => {
      setDesktopSectorsOpen(false);
      desktopCloseTimerRef.current = null;
    }, 500);
  };

  useEffect(() => {
    setMobileOpen(false);
    setMobileSectorsOpen(false);
    cancelDesktopClose();
    setDesktopSectorsOpen(false);
    setDesktopSectorsPinned(false);
  }, [pathname]);

  useEffect(() => () => cancelDesktopClose(), []);

  useEffect(() => {
    const onOutsidePointerDown = (event: PointerEvent) => {
      if (!desktopSectorsPinned || !desktopMenuRef.current || desktopMenuRef.current.contains(event.target as Node)) return;
      if (desktopCloseTimerRef.current !== null) {
        window.clearTimeout(desktopCloseTimerRef.current);
        desktopCloseTimerRef.current = null;
      }
      setDesktopSectorsPinned(false);
      setDesktopSectorsOpen(false);
    };
    document.addEventListener("pointerdown", onOutsidePointerDown);
    return () => document.removeEventListener("pointerdown", onOutsidePointerDown);
  }, [desktopSectorsPinned]);

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusFrame = window.requestAnimationFrame(() => closeRef.current?.focus());

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        if (mobileSectorsOpen) {
          setMobileSectorsOpen(false);
          window.requestAnimationFrame(() => mobileSectorsButtonRef.current?.focus());
        } else {
          setMobileOpen(false);
          setMobileSectorsOpen(false);
          window.requestAnimationFrame(() => triggerRef.current?.focus());
        }
        return;
      }

      if (event.key !== "Tab" || !drawerRef.current) return;
      const focusable = Array.from(drawerRef.current.querySelectorAll<HTMLElement>(focusableSelector)).filter((element) => element.offsetParent !== null);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen, mobileSectorsOpen]);

  useEffect(() => {
    const onDesktopResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
        setMobileSectorsOpen(false);
      }
    };
    window.addEventListener("resize", onDesktopResize);
    return () => window.removeEventListener("resize", onDesktopResize);
  }, []);

  useEffect(() => {
    const onDesktopEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        cancelDesktopClose();
        setDesktopSectorsOpen(false);
        setDesktopSectorsPinned(false);
        window.requestAnimationFrame(() => desktopTriggerRef.current?.focus());
      }
    };
    window.addEventListener("keydown", onDesktopEscape);
    return () => window.removeEventListener("keydown", onDesktopEscape);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E6ECF3]/90 bg-white/90 backdrop-blur-xl">
      <div className="container-shell">
        <div className="flex h-[76px] items-center justify-between gap-5">
          <Link href="/" className="group flex shrink-0 items-center gap-3" aria-label="Geevishman Group home">
            <Image className="h-auto w-[154px] transition duration-300 group-hover:scale-[1.02] sm:w-[174px]" src="/brand/geevishman-horizontal.png" alt="Geevishman Group" width={556} height={205} priority />
          </Link>

          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main navigation">
            <Link className={`nav-link ${pathname === "/" ? "nav-link-active" : ""}`} href="/">Home</Link>
            <Link className={`nav-link ${isActive("/about") ? "nav-link-active" : ""}`} href="/about">About</Link>
            <div ref={desktopMenuRef} className="relative" onMouseEnter={openDesktopSectors} onMouseLeave={scheduleDesktopClose}>
              <button
                ref={desktopTriggerRef}
                type="button"
                className={`nav-link inline-flex items-center gap-1.5 ${sectorsActive ? "nav-link-active" : ""}`}
                aria-expanded={desktopSectorsOpen}
                aria-haspopup="true"
                aria-controls="desktop-sectors-menu"
                onClick={() => {
                  if (desktopSectorsPinned) {
                    setDesktopSectorsPinned(false);
                    setDesktopSectorsOpen(false);
                  } else {
                    setDesktopSectorsPinned(true);
                    openDesktopSectors();
                  }
                }}
              >
                Sectors
                <ChevronDown className={`h-3.5 w-3.5 transition-transform ${desktopSectorsOpen ? "rotate-180" : ""}`} aria-hidden="true" />
              </button>
              {desktopSectorsOpen && (
                <div className="dropdown-bridge absolute left-1/2 top-full z-50 w-[560px] -translate-x-1/2 pt-3" onMouseEnter={openDesktopSectors} onMouseLeave={scheduleDesktopClose}>
                  <div id="desktop-sectors-menu" className="grid grid-cols-2 gap-1 rounded-[22px] border border-[#DDE7F2] bg-white p-3 shadow-[0_24px_55px_rgba(15,43,75,0.16)]">
                    {sectors.map((sector) => {
                      const Icon = sector.icon;
                      return <Link key={sector.slug} href={`/sectors/${sector.slug}`} className="group flex items-center gap-3 rounded-2xl p-3 transition hover:bg-[#F3F7FD]"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EEF4FE] text-[#0B3D91] transition group-hover:bg-[#0B3D91] group-hover:text-white"><Icon className="h-4 w-4" aria-hidden="true" /></span><span><span className="block text-[12px] font-bold text-[#102A43]">{sector.name}</span><span className="mt-0.5 block text-[10px] leading-4 text-[#7B8EA5]">Explore division</span></span></Link>;
                    })}
                  </div>
                </div>
              )}
            </div>
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/contact" className="button-primary hidden min-h-11 px-5 text-[13px] sm:inline-flex">Contact Us</Link>
            <button
              ref={triggerRef}
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#DCE6F2] bg-white text-[#0B3D91] transition hover:border-[#0B3D91] hover:bg-[#F3F7FD] lg:hidden"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              aria-controls={mobileDrawerId}
              onClick={() => (mobileOpen ? closeMobileMenu(true) : setMobileOpen(true))}
            >
              {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && <button type="button" className="fixed inset-0 z-[60] cursor-default bg-[#072B67]/25 backdrop-blur-[2px] lg:hidden" aria-label="Close navigation menu" onClick={() => closeMobileMenu(true)} />}

      <div
        id={mobileDrawerId}
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="mobile-drawer-title"
        aria-hidden={!mobileOpen}
        className={`fixed inset-y-0 right-0 z-[70] flex h-[100dvh] w-[min(88vw,390px)] flex-col overflow-y-auto border-l border-[#DDE7F2] bg-white shadow-[-18px_0_50px_rgba(15,43,75,0.18)] transition-transform duration-300 ease-out lg:hidden ${mobileOpen ? "translate-x-0" : "pointer-events-none invisible translate-x-full"}`}
        >
        <div className="flex items-center justify-between border-b border-[#E7EDF4] px-5 py-5">
          <div><Image className="h-auto w-[118px]" src="/brand/geevishman-vertical.png" alt="Geevishman Group" width={333} height={264} /><p id="mobile-drawer-title" className="sr-only">Geevishman Group navigation</p></div>
          <button ref={closeRef} type="button" className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE6F2] text-[#0B3D91] transition hover:border-[#0B3D91] hover:bg-[#F3F7FD]" aria-label="Close navigation menu" onClick={() => closeMobileMenu(true)}><X className="h-5 w-5" aria-hidden="true" /></button>
        </div>
        <nav className="flex flex-1 flex-col gap-1 px-4 py-5" aria-label="Mobile navigation">
          <Link onClick={() => closeMobileMenu(false)} className={`rounded-2xl px-4 py-3.5 text-sm font-semibold ${pathname === "/" ? "bg-[#F0F5FD] text-[#0B3D91]" : "text-[#52677D] hover:bg-[#F7F9FC]"}`} href="/">Home</Link>
          <Link onClick={() => closeMobileMenu(false)} className={`rounded-2xl px-4 py-3.5 text-sm font-semibold ${isActive("/about") ? "bg-[#F0F5FD] text-[#0B3D91]" : "text-[#52677D] hover:bg-[#F7F9FC]"}`} href="/about">About</Link>
          <button ref={mobileSectorsButtonRef} type="button" className={`flex items-center justify-between rounded-2xl px-4 py-3.5 text-left text-sm font-semibold ${sectorsActive ? "bg-[#F0F5FD] text-[#0B3D91]" : "text-[#52677D] hover:bg-[#F7F9FC]"}`} onClick={() => setMobileSectorsOpen((open) => !open)} aria-expanded={mobileSectorsOpen} aria-controls={mobileSectorsId}><span>Sectors</span><ChevronDown className={`h-4 w-4 transition-transform ${mobileSectorsOpen ? "rotate-180" : ""}`} aria-hidden="true" /></button>
          <div id={mobileSectorsId} aria-hidden={!mobileSectorsOpen} className={`grid overflow-hidden rounded-2xl bg-[#F7F9FC] px-2 transition-[max-height,opacity,margin] duration-300 ${mobileSectorsOpen ? "mt-1 max-h-[700px] py-2 opacity-100" : "pointer-events-none m-0 max-h-0 py-0 opacity-0"}`}>
            {sectors.map((sector) => { const Icon = sector.icon; return <Link onClick={() => closeMobileMenu(false)} key={sector.slug} href={`/sectors/${sector.slug}`} className="flex items-center gap-3 rounded-xl px-3 py-3 text-xs font-semibold text-[#52677D] transition hover:bg-white hover:text-[#0B3D91]"><span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#0B3D91]"><Icon className="h-4 w-4" aria-hidden="true" /></span>{sector.name}</Link>; })}
          </div>
          <Link onClick={() => closeMobileMenu(false)} className="mt-2 flex items-center justify-between rounded-2xl border border-[#CFE0FB] bg-[#F4F8FF] px-4 py-3.5 text-sm font-bold text-[#0B3D91]" href="/sectors/it">IT Sector <span className="text-xs font-semibold text-[#7A8CA0]">Explore</span></Link>
          <Link onClick={() => closeMobileMenu(false)} className="button-primary mt-3 min-h-12 w-full" href="/contact">Contact Us</Link>
        </nav>
        <div className="border-t border-[#E7EDF4] px-5 py-5"><p className="text-xs leading-5 text-[#7A8CA0]">Technology, industry, education, trade, logistics, design, and infrastructure — connected through one group.</p></div>
      </div>
    </header>
  );
}
