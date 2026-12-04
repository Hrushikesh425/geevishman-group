"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export function CinematicMotion({ children }: { children: React.ReactNode }) {
  const [showPreloader, setShowPreloader] = useState(false);

  useEffect(() => {
    const hasSeenIntro = window.sessionStorage.getItem("geevishman-cinematic-intro");
    if (!hasSeenIntro && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShowPreloader(true);
      window.sessionStorage.setItem("geevishman-cinematic-intro", "true");
    }
  }, []);

  useEffect(() => {
    let disposed = false;
    let cleanupMotion: (() => void) | undefined;

    void (async () => {
      const [{ default: gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger"), import("lenis")]);
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger);

      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let lenis: InstanceType<typeof Lenis> | null = null;
      let ticker: ((time: number) => void) | null = null;

      if (!reducedMotion) {
        lenis = new Lenis({ autoRaf: false, lerp: 0.085, smoothWheel: true, syncTouch: false });
        lenis.on("scroll", ScrollTrigger.update);
        ticker = (time) => lenis?.raf(time * 1000);
        gsap.ticker.add(ticker);
        gsap.ticker.lagSmoothing(0);
      }

      const context = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-cinematic-heading]").forEach((heading) => {
          gsap.fromTo(heading, { y: 42, opacity: 0, filter: "blur(10px)" }, { y: 0, opacity: 1, filter: "blur(0px)", duration: 1.05, ease: "power3.out", scrollTrigger: { trigger: heading, start: "top 88%", once: true } });
        });

        gsap.utils.toArray<HTMLElement>("[data-cinematic-card]").forEach((card) => {
          gsap.fromTo(card, { y: 34, opacity: 0, scale: 0.97, filter: "blur(8px)" }, { y: 0, opacity: 1, scale: 1, filter: "blur(0px)", duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: card, start: "top 92%", once: true } });
        });

        gsap.utils.toArray<HTMLElement>("[data-cinematic-hero-heading]").forEach((heading) => {
          gsap.fromTo(heading, { y: 68, opacity: 0, scale: 0.96, filter: "blur(16px)" }, { y: 0, opacity: 1, scale: 1, filter: "blur(0px)", duration: 1.25, delay: 0.18, ease: "power4.out" });
        });
      });

      cleanupMotion = () => {
        context.revert();
        if (ticker) gsap.ticker.remove(ticker);
        lenis?.destroy();
      };
    })();

    return () => {
      disposed = true;
      cleanupMotion?.();
    };
  }, []);

  useEffect(() => {
    if (!showPreloader) return;
    let disposed = false;
    let timeline: ReturnType<typeof import("gsap").default.timeline> | null = null;
    const fallback = window.setTimeout(() => setShowPreloader(false), 1500);

    void (async () => {
      const { default: gsap } = await import("gsap");
      if (disposed) return;
      const preloader = document.querySelector<HTMLElement>("[data-cinematic-preloader]");
      if (!preloader) return;
      const logo = preloader.querySelector<HTMLElement>("[data-preloader-logo]");
      const progress = preloader.querySelector<HTMLElement>("[data-preloader-progress]");
      timeline = gsap.timeline({ delay: 0.05, onComplete: () => setShowPreloader(false) });
      timeline.fromTo(logo, { y: 16, opacity: 0, filter: "blur(8px)" }, { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.34, ease: "power3.out" });
      timeline.fromTo(progress, { scaleX: 0 }, { scaleX: 1, duration: 0.42, ease: "power2.inOut" }, "-=0.16");
      timeline.to(preloader, { yPercent: -100, duration: 0.46, ease: "power4.inOut" }, "+=0.06");
    })();

    return () => {
      disposed = true;
      window.clearTimeout(fallback);
      timeline?.kill();
    };
  }, [showPreloader]);

  return <>{showPreloader && <div className="cinematic-preloader" data-cinematic-preloader aria-hidden="true"><div data-preloader-logo className="cinematic-preloader-logo"><Image className="h-auto w-[210px]" src="/brand/geevishman-horizontal.png" alt="Geevishman" width={556} height={205} /><span className="sr-only">Geevishman</span></div><div className="cinematic-preloader-track"><span data-preloader-progress /></div></div>}{children}</>;
}
