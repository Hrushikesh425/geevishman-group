"use client";

import Image from "next/image";
import { useEffect, useRef, type PointerEvent as ReactPointerEvent } from "react";
import { ArrowUpRight, BarChart3, Bot, Cloud, Sparkles } from "lucide-react";

export function HeroVisual({ image, label = "One group. Many possibilities." }: { image?: string; label?: string }) {
  const visualImage = image ?? "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80";
  const visualRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
    };
  }, []);

  const resetTilt = () => {
    if (!visualRef.current) return;
    if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
    frameRef.current = window.requestAnimationFrame(() => {
      visualRef.current?.style.setProperty("--tilt-x", "0deg");
      visualRef.current?.style.setProperty("--tilt-y", "0deg");
    });
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !visualRef.current) return;
    const rect = visualRef.current.getBoundingClientRect();
    const x = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const y = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    const tiltX = Math.max(-1, Math.min(1, x)) * 1.5;
    const tiltY = Math.max(-1, Math.min(1, y)) * -1.5;
    if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
    frameRef.current = window.requestAnimationFrame(() => {
      visualRef.current?.style.setProperty("--tilt-x", `${tiltX}deg`);
      visualRef.current?.style.setProperty("--tilt-y", `${tiltY}deg`);
    });
  };

  return (
    <div ref={visualRef} className="hero-visual hero-tilt p-3 sm:p-4 lg:p-5" onPointerMove={handlePointerMove} onPointerLeave={resetTilt} onPointerCancel={resetTilt}>
      <div className="absolute left-6 top-6 z-10 flex items-center gap-2 rounded-full border border-white/70 bg-white/75 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-[#0B3D91] shadow-sm backdrop-blur sm:left-8 sm:top-8">
        <span aria-hidden="true" className="pulse-dot h-2 w-2 rounded-full bg-[#0E9F6E]" /> {label}
      </div>
      <div className="orbit-ring orbit-ring-one" aria-hidden="true" />
      <div className="orbit-ring orbit-ring-two" aria-hidden="true" />
      <div className="hero-vfx-glow" aria-hidden="true" />
      <div className="hero-vfx-grid" aria-hidden="true" />
      <div className="hero-vfx-beam" aria-hidden="true" />
      <span className="hero-spark hero-spark-one" aria-hidden="true" />
      <span className="hero-spark hero-spark-two" aria-hidden="true" />
      <div className="relative z-10 flex h-full min-h-[380px] flex-col justify-between gap-4 pt-14">
        <div className="hero-photo relative mx-auto min-h-[220px] w-full max-w-[520px]">
          <Image src={visualImage} alt="Abstract technology and industry visual" fill priority sizes="(max-width: 640px) 100vw, 520px" quality={75} className="object-cover" />
          <div className="relative z-10 flex h-full min-h-[220px] flex-col justify-end p-6 text-white sm:p-7">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#BEE9D7]"><Sparkles className="h-4 w-4" aria-hidden="true" /> Connected thinking, grounded execution</div>
            <p className="mt-3 max-w-[310px] text-2xl font-semibold leading-tight tracking-[-0.04em]">Ideas become impact when the right capabilities work together.</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          <div className="floating-card rounded-2xl border border-white/80 bg-white/85 p-4 shadow-[0_14px_30px_rgba(15,43,75,0.1)] backdrop-blur">
            <div className="flex items-center justify-between"><span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#E9F1FF] text-[#0B3D91]"><Bot className="h-4 w-4" aria-hidden="true" /></span><ArrowUpRight className="h-4 w-4 text-[#0E9F6E]" aria-hidden="true" /></div>
            <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.11em] text-[#7890A8]">Innovation</p>
            <p className="mt-1 text-lg font-bold tracking-[-0.03em] text-[#102A43]">AI-ready</p>
          </div>
          <div className="floating-card-delayed rounded-2xl border border-white/80 bg-white/85 p-4 shadow-[0_14px_30px_rgba(15,43,75,0.1)] backdrop-blur">
            <div className="flex items-center justify-between"><span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#E7F8F1] text-[#0E9F6E]"><BarChart3 className="h-4 w-4" aria-hidden="true" /></span><Cloud className="h-4 w-4 text-[#0B3D91]" aria-hidden="true" /></div>
            <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.11em] text-[#7890A8]">Perspective</p>
            <p className="mt-1 text-lg font-bold tracking-[-0.03em] text-[#102A43]">360° view</p>
          </div>
        </div>
      </div>
      <div className="dot-grid absolute bottom-5 right-5 h-24 w-24 rounded-2xl opacity-60" aria-hidden="true" />
    </div>
  );
}
