"use client";

import { useEffect } from "react";

export function CinematicMotion({ children }: { children: React.ReactNode }) {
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

  return <>{children}</>;
}
