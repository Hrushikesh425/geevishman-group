"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type ScrollLinkedVariant = "hero" | "parallax" | "headline" | "subtle";

const variants: Record<ScrollLinkedVariant, { endY: number; endScale: number; endOpacity: number; endBlur: number; scrub: number }> = {
  hero: { endY: -118, endScale: 0.965, endOpacity: 0.58, endBlur: 2, scrub: 1.1 },
  headline: { endY: -82, endScale: 0.945, endOpacity: 0.44, endBlur: 1.5, scrub: 1 },
  parallax: { endY: -42, endScale: 1, endOpacity: 1, endBlur: 0, scrub: 1.2 },
  subtle: { endY: -44, endScale: 0.985, endOpacity: 0.78, endBlur: 0.5, scrub: 1.25 },
};

export function ScrollLinked({ children, className = "", variant = "parallax", strength = 1 }: { children: React.ReactNode; className?: string; variant?: ScrollLinkedVariant; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const motion = variants[variant];
    const ctx = gsap.context(() => {
      const progress = { value: 0 };
      gsap.to(element, {
        y: motion.endY * strength,
        scale: 1 - ((1 - motion.endScale) * strength),
        opacity: 1 - ((1 - motion.endOpacity) * strength),
        filter: `blur(${motion.endBlur * strength}px)`,
        ease: "none",
        scrollTrigger: {
          trigger: element,
          start: "top top",
          end: "bottom top",
          scrub: motion.scrub,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            progress.value = self.progress;
            element.style.setProperty("--scroll-progress", `${self.progress}`);
            element.style.setProperty("--scroll-vfx-y", `${-self.progress * 48 * strength}px`);
            element.style.setProperty("--scroll-orbit-rotation", `${self.progress * 190 * strength}deg`);
            element.style.setProperty("--scroll-glow-x", `${self.progress * 70 * strength}px`);
            element.style.setProperty("--scroll-glow-opacity", `${0.55 + self.progress * 0.45 * strength}`);
            element.style.setProperty("--scroll-glow-scale", `${1 + self.progress * 0.35 * strength}`);
            element.style.setProperty("--scroll-grid-opacity", `${0.5 + self.progress * 0.5 * strength}`);
            element.style.setProperty("--scroll-beam-opacity", `${0.2 + self.progress * 0.8 * strength}`);
            element.style.setProperty("--scroll-grid-rotation", `${self.progress * -4 * strength}deg`);
            element.style.setProperty("--scroll-beam-rotation", `${self.progress * 8 * strength}deg`);
          },
        },
      });
      element.style.setProperty("--scroll-progress", `${progress.value}`);
    }, ref);

    return () => ctx.revert();
  }, [strength, variant]);

  return <div ref={ref} className={`scroll-linked scroll-linked-${variant} ${className}`}>{children}</div>;
}
