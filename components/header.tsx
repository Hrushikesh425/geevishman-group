"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Mail, Menu, Phone, X } from "lucide-react";
import { sectorGroups, sectors } from "@/lib/data";
import { SITE_BRAND_NAME, SITE_EMAIL, SITE_PHONES } from "@/lib/site";

const mobileDrawerId = "mobile-navigation-drawer";
const mobileSectorsId = "mobile-sectors-menu";
const desktopSectorsMenuId = "desktop-sectors-menu";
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
  const sectorsActive = pathname.startsWith("/services");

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

  const closeDesktopSectors = useCallback(() => {
    if (desktopCloseTimerRef.current !== null) {
      window.clearTimeout(desktopCloseTimerRef.current);
      desktopCloseTimerRef.current = null;
    }
    setDesktopSectorsOpen(false);
    setDesktopSectorsPinned(false);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMobileSectorsOpen(pathname.startsWith("/services"));
    closeDesktopSectors();
  }, [pathname, closeDesktopSectors]);

  useEffect(() => () => cancelDesktopClose(), []);

  useEffect(() => {
    const onOutsidePointerDown = (event: PointerEvent) => {
      if (!desktopSectorsPinned || !desktopMenuRef.current || desktopMenuRef.current.contains(event.target as Node)) return;
      closeDesktopSectors();
    };
    document.addEventListener("pointerdown", onOutsidePointerDown);
    return () => document.removeEventListener("pointerdown", onOutsidePointerDown);
  }, [desktopSectorsPinned, closeDesktopSectors]);

  useEffect(() => {
    if (!mobileOpen) return;

    const scrollY = window.scrollY;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    const bodyStyle = document.body.style;
    const previousBodyStyles = {
      position: bodyStyle.position,
      top: bodyStyle.top,
      left: bodyStyle.left,
      right: bodyStyle.right,
      width: bodyStyle.width,
      overflow: bodyStyle.overflow,
      paddingRight: bodyStyle.paddingRight,
    };
    bodyStyle.position = "fixed";
    bodyStyle.top = `-${scrollY}px`;
    bodyStyle.left = "0";
    bodyStyle.right = "0";
    bodyStyle.width = "100%";
    bodyStyle.overflow = "hidden";
    bodyStyle.paddingRight = `${scrollbarWidth}px`;

    return () => {
      bodyStyle.position = previousBodyStyles.position;
      bodyStyle.top = previousBodyStyles.top;
      bodyStyle.left = previousBodyStyles.left;
      bodyStyle.right = previousBodyStyles.right;
      bodyStyle.width = previousBodyStyles.width;
      bodyStyle.overflow = previousBodyStyles.overflow;
      bodyStyle.paddingRight = previousBodyStyles.paddingRight;
      window.scrollTo(0, scrollY);
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;

    const focusFrame = window.requestAnimationFrame(() => closeRef.current?.focus());
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        if (mobileSectorsOpen) {
          setMobileSectorsOpen(false);
          window.requestAnimationFrame(() => mobileSectorsButtonRef.current?.focus());
        } else {
          closeMobileMenu(true);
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
    };
  }, [mobileOpen, mobileSectorsOpen]);

  useEffect(() => {
    const onDesktopResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
        setMobileSectorsOpen(false);
      } else {
        closeDesktopSectors();
      }
    };
    window.addEventListener("resize", onDesktopResize);
    return () => window.removeEventListener("resize", onDesktopResize);
  }, [closeDesktopSectors]);

  useEffect(() => {
    const onDesktopEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeDesktopSectors();
        window.requestAnimationFrame(() => desktopTriggerRef.current?.focus());
      }
    };
    window.addEventListener("keydown", onDesktopEscape);
    return () => window.removeEventListener("keydown", onDesktopEscape);
  }, [closeDesktopSectors]);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E6ECF3]/90 bg-white/95 backdrop-blur-xl">
      <div className="hidden border-b border-[#DCE7F3] bg-[#0B3D91] sm:block">
        <div className="container-shell flex h-9 items-center justify-between text-[10px] font-semibold text-white/75">
          <a className="inline-flex items-center gap-2 transition hover:text-white" href={SITE_PHONES[0].href}><Phone className="h-3 w-3" aria-hidden="true" />{SITE_PHONES[0].label}</a>
          <a className="inline-flex items-center gap-2 transition hover:text-white" href={`mailto:${SITE_EMAIL}`}><Mail className="h-3 w-3" aria-hidden="true" />{SITE_EMAIL}</a>
        </div>
      </div>

      <div className="container-shell">
        <div className="flex h-[68px] items-center justify-between gap-5">
          <Link href="/" className="group flex shrink-0 items-center gap-3" aria-label={`${SITE_BRAND_NAME} home`}>
            <Image className="h-auto w-[148px] transition duration-300 group-hover:scale-[1.02] sm:w-[168px]" src="/brand/geevishman-horizontal.png" alt={SITE_BRAND_NAME} width={556} height={205} priority />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            <Link className={`nav-link ${pathname === "/" ? "nav-link-active" : ""}`} href="/">Home</Link>
            <Link className={`nav-link ${isActive("/about") ? "nav-link-active" : ""}`} href="/about">About</Link>
            <div ref={desktopMenuRef} className="relative" onMouseEnter={openDesktopSectors} onMouseLeave={scheduleDesktopClose}>
              <button
                ref={desktopTriggerRef}
                type="button"
                className={`nav-link inline-flex items-center gap-1.5 ${sectorsActive ? "nav-link-active" : ""}`}
                aria-expanded={desktopSectorsOpen}
                aria-haspopup="true"
                aria-controls={desktopSectorsMenuId}
                onClick={() => {
                  if (desktopSectorsPinned) {
                    closeDesktopSectors();
                  } else {
                    setDesktopSectorsPinned(true);
                    openDesktopSectors();
                  }
                }}
              >
                Services

                <ChevronDown className={`h-3.5 w-3.5 transition-transform ${desktopSectorsOpen ? "rotate-180" : ""}`} aria-hidden="true" />
              </button>
              {desktopSectorsOpen && (
                <>
                  <button type="button" tabIndex={-1} aria-label="Close services menu" className="fixed inset-x-0 bottom-0 top-[104px] z-40 cursor-default bg-[#072B67]/10" onClick={closeDesktopSectors} />
                  <div id={desktopSectorsMenuId} className="fixed inset-x-0 top-[104px] z-50 border-b border-[#DDE7F2] bg-white shadow-[0_24px_60px_rgba(15,43,75,0.18)]" onMouseEnter={openDesktopSectors} onMouseLeave={scheduleDesktopClose}>
                    <div className="container-shell py-5">
                      <div className="grid gap-4 lg:grid-cols-[1fr_260px]">
                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                          {sectorGroups.map((group) => (
                            <div key={group.title} className="rounded-2xl border border-[#E1E8F0] bg-[#F8FAFC] p-4">
                              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#08734F]">{group.title}</p>
                              <div className="mt-3 space-y-1">
                                {group.slugs.map((slug) => {
                                  const sector = sectors.find((item) => item.slug === slug);
                                  if (!sector) return null;
                                  const Icon = sector.icon;
                                  return (
                                    <Link onClick={closeDesktopSectors} key={slug} href={`/services/${slug}`} className="group flex items-center gap-2.5 rounded-xl px-2 py-2 transition hover:bg-white">
                                      <Icon className="h-3.5 w-3.5 shrink-0 text-[#0B3D91]" aria-hidden="true" />
                                      <span className="text-[11px] font-semibold text-[#52677D] transition group-hover:text-[#0B3D91]">{sector.name.replace(" Sector", "")}</span>
                                    </Link>
                                  );
                                })}
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="hidden rounded-[22px] bg-[#0B3D91] p-5 text-white lg:block">
                          <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#A9E5CB]">Need guidance?</span>
                          <p className="mt-4 text-xl font-semibold leading-7">Not sure which division fits?</p>
                          <p className="mt-3 text-xs leading-5 text-white/65">Tell us your goal and we will point you to the right starting point.</p>
                          <Link onClick={closeDesktopSectors} href="/contact" className="mt-6 inline-flex items-center gap-2 text-xs font-bold text-white">Talk to our team <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></Link>
                        </div>
                      </div>
                      <div className="mt-4 flex items-center justify-between border-t border-[#E7EDF4] pt-3">
                        <span className="text-[11px] font-semibold text-[#52677D]">Explore all divisions</span>
                        <Link onClick={closeDesktopSectors} href="/contact" className="inline-flex items-center gap-2 text-[11px] font-bold text-[#0B3D91]">Need guidance? Talk to us <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /></Link>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
            <Link className={`nav-link ${isActive("/insights") ? "nav-link-active" : ""}`} href="/insights">Insights</Link>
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

      {mobileOpen && <button type="button" tabIndex={-1} className="fixed inset-0 z-[60] cursor-default bg-[#072B67]/25 backdrop-blur-[2px] lg:hidden" aria-label="Close navigation menu" onClick={() => closeMobileMenu(true)} />}

      <div
        id={mobileDrawerId}
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="mobile-drawer-title"
        aria-hidden={!mobileOpen}
        className={`fixed inset-y-0 right-0 z-[70] flex h-[100dvh] w-[min(88vw,390px)] flex-col overflow-hidden border-l border-[#DDE7F2] bg-white shadow-[-18px_0_50px_rgba(15,43,75,0.18)] transition-transform duration-300 ease-out lg:hidden ${mobileOpen ? "translate-x-0" : "pointer-events-none invisible translate-x-full"}`}
      >
        <div className="flex h-9 shrink-0 items-center justify-between bg-[#0B3D91] px-4 text-[10px] font-semibold text-white/75">
          <a className="inline-flex items-center gap-1.5" href={SITE_PHONES[0].href}><Phone className="h-3 w-3" aria-hidden="true" />{SITE_PHONES[0].label}</a>
          <a className="inline-flex items-center gap-1.5" href={`mailto:${SITE_EMAIL}`}><Mail className="h-3 w-3" aria-hidden="true" />{SITE_EMAIL}</a>
        </div>
        <div className="flex shrink-0 items-center justify-between border-b border-[#E7EDF4] px-5 py-4">
          <div><Image className="h-auto w-[118px]" src="/brand/geevishman-vertical.png" alt={SITE_BRAND_NAME} width={333} height={264} /><p id="mobile-drawer-title" className="sr-only">{SITE_BRAND_NAME} navigation</p></div>
          <button ref={closeRef} type="button" className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE6F2] text-[#0B3D91] transition hover:border-[#0B3D91] hover:bg-[#F3F7FD]" aria-label="Close navigation menu" onClick={() => closeMobileMenu(true)}><X className="h-5 w-5" aria-hidden="true" /></button>
        </div>
        <nav className="flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto overscroll-contain px-4 py-5 [webkit-overflow-scrolling:touch] [touch-action:pan-y]" aria-label="Mobile navigation">
          <Link onClick={() => closeMobileMenu(false)} className={`rounded-2xl px-4 py-3.5 text-sm font-semibold ${pathname === "/" ? "bg-[#F0F5FD] text-[#0B3D91]" : "text-[#52677D] hover:bg-[#F7F9FC]"}`} href="/">Home</Link>
          <Link onClick={() => closeMobileMenu(false)} className={`rounded-2xl px-4 py-3.5 text-sm font-semibold ${isActive("/about") ? "bg-[#F0F5FD] text-[#0B3D91]" : "text-[#52677D] hover:bg-[#F7F9FC]"}`} href="/about">About</Link>
          <button ref={mobileSectorsButtonRef} type="button" className={`flex items-center justify-between rounded-2xl px-4 py-3.5 text-left text-sm font-semibold ${sectorsActive ? "bg-[#F0F5FD] text-[#0B3D91]" : "text-[#52677D] hover:bg-[#F7F9FC]"}`} onClick={() => setMobileSectorsOpen((open) => !open)} aria-expanded={mobileSectorsOpen} aria-controls={mobileSectorsId}><span>Services</span><ChevronDown className={`h-4 w-4 transition-transform ${mobileSectorsOpen ? "rotate-180" : ""}`} aria-hidden="true" /></button>
          <div id={mobileSectorsId} aria-hidden={!mobileSectorsOpen} className={`grid overflow-y-auto overscroll-contain rounded-2xl bg-[#F7F9FC] px-2 transition-[max-height,opacity,margin] duration-300 [webkit-overflow-scrolling:touch] ${mobileSectorsOpen ? "mt-1 max-h-[560px] py-2 opacity-100" : "pointer-events-none m-0 max-h-0 py-0 opacity-0"}`}>
            {sectorGroups.map((group) => (
              <div key={group.title} className="px-2 py-2">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#08734F]">{group.title}</p>
                <div className="mt-2 grid grid-cols-2 gap-1">
                  {group.slugs.map((slug) => {
                    const sector = sectors.find((item) => item.slug === slug);
                    if (!sector) return null;
                    return <Link onClick={() => closeMobileMenu(false)} key={slug} href={`/services/${slug}`} className="truncate rounded-lg bg-white px-2.5 py-2.5 text-[11px] font-semibold text-[#52677D] transition hover:text-[#0B3D91]">{sector.name.replace(" Sector", "")}</Link>;
                  })}
                </div>
              </div>
            ))}
          </div>
          <Link onClick={() => closeMobileMenu(false)} className={`rounded-2xl px-4 py-3.5 text-sm font-semibold ${isActive("/insights") ? "bg-[#F0F5FD] text-[#0B3D91]" : "text-[#52677D] hover:bg-[#F7F9FC]"}`} href="/insights">Insights</Link>
          <Link onClick={() => closeMobileMenu(false)} className="button-primary mt-3 min-h-12 w-full" href="/contact">Contact Us</Link>
          <a href={SITE_PHONES[0].href} className="mt-2 flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#0E9F6E] text-xs font-bold text-[#087A55]"><Phone className="h-3.5 w-3.5" aria-hidden="true" />Call {SITE_PHONES[0].label}</a>
        </nav>
        <div className="shrink-0 border-t border-[#E7EDF4] px-5 py-4"><p className="text-sm leading-6 text-[#52677D]">Technology, industry, education, trade, logistics, design, and infrastructure &mdash; connected through one group.</p></div>
      </div>
    </header>
  );
}
