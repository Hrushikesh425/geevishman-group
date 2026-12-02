"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, CheckCircle2 } from "lucide-react";
import type { ProcessItem } from "@/lib/data";

export function ProcessScrollStory({ steps }: { steps: ProcessItem[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const stepRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    let frame = 0;

    const updateActiveStep = () => {
      frame = 0;
      const anchor = window.innerHeight * 0.42;
      let nextIndex = 0;
      stepRefs.current.forEach((element, index) => {
        if (element && element.getBoundingClientRect().top <= anchor) nextIndex = index;
      });
      setActiveIndex(nextIndex);
    };

    const scheduleUpdate = () => {
      if (frame === 0) frame = window.requestAnimationFrame(updateActiveStep);
    };

    updateActiveStep();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      if (frame !== 0) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [steps.length]);

  const activeStep = steps[activeIndex] ?? steps[0];
  const progress = steps.length > 1 ? activeIndex / (steps.length - 1) : 0;

  return (
    <div className="process-story grid gap-8 lg:grid-cols-[.72fr_1.28fr] lg:gap-14">
      <div className="lg:sticky lg:top-32 lg:self-start">
        <div className="process-story-card relative overflow-hidden rounded-[30px] bg-[#0B3D91] p-7 text-white shadow-[0_22px_50px_rgba(11,61,145,0.18)] sm:p-9" style={{ "--process-progress": progress, "--process-y": `${-progress * 4}px` } as React.CSSProperties}>
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border-[34px] border-white/10" aria-hidden="true" />
          <div className="absolute bottom-8 right-8 h-28 w-28 rounded-full border border-[#60D2A9]/30" style={{ transform: `scale(${0.85 + progress * 0.3})`, transition: "transform 700ms cubic-bezier(.22,1,.36,1)" }} aria-hidden="true" />
          <div className="relative z-10 flex items-center justify-between"><span className="text-[10px] font-bold uppercase tracking-[0.17em] text-[#A9E5CB]">The Geevishman rhythm</span><ArrowDownRight className="h-5 w-5 text-[#8FE0BF]" aria-hidden="true" /></div>
          <div className="relative z-10 mt-20 min-h-[190px]">
            <p className="text-7xl font-semibold leading-none tracking-[-0.1em] text-white/20">0{activeIndex + 1}</p>
            <div className="mt-[-18px] transition-[opacity,transform,filter] duration-500" key={activeStep.title}><h3 className="text-3xl font-semibold leading-tight tracking-[-0.06em]">{activeStep.title}</h3><p className="mt-4 max-w-[350px] text-sm leading-7 text-white/70">{activeStep.description}</p></div>
          </div>
          <div className="relative z-10 mt-8"><div className="h-1 overflow-hidden rounded-full bg-white/15"><div className="h-full origin-left rounded-full bg-[#60D2A9] transition-transform duration-700" style={{ transform: `scaleX(${Math.max(0.12, progress)})` }} /></div><div className="mt-3 flex justify-between text-[10px] font-semibold text-white/45"><span>Understand</span><span>Support & grow</span></div></div>
        </div>
      </div>
      <div className="relative space-y-3">
        <div className="absolute bottom-8 left-6 top-8 hidden w-px bg-[#DDE7F2] sm:block" aria-hidden="true" />
        {steps.map((step, index) => <div ref={(element) => { stepRefs.current[index] = element; }} key={step.title} className={`process-step scroll-native-reveal relative grid gap-4 rounded-[24px] border p-5 transition-[border-color,background-color,box-shadow,transform] duration-500 sm:grid-cols-[48px_1fr] sm:gap-5 sm:p-6 ${index === activeIndex ? "process-step-active border-[#BFD1EC] bg-white shadow-[0_16px_34px_rgba(15,43,75,0.08)] sm:translate-x-2" : "border-[#E3EAF2] bg-[#FBFCFE]"}`} aria-current={index === activeIndex ? "step" : undefined}><span className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-4 border-white text-sm font-bold shadow-[0_0_0_1px_#D6E2F1] ${index === activeIndex ? "bg-[#0E9F6E] text-white" : "bg-[#E9F1FF] text-[#0B3D91]"}`}>{index === activeIndex ? <CheckCircle2 className="h-5 w-5" aria-hidden="true" /> : `0${index + 1}`}</span><div><p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#0E9F6E]">Stage 0{index + 1}</p><h3 className="mt-2 text-lg font-bold tracking-[-0.03em] text-[#102A43]">{step.title}</h3><p className="mt-2 text-sm leading-6 text-[#6C7F93]">{step.description}</p></div></div>)}
      </div>
    </div>
  );
}
