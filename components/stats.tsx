"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(value);
      return;
    }
    const duration = 1100;
    const start = performance.now();
    let frame = 0;
    const update = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      setCount(Math.round(value * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(update);
    };
    frame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frame);
  }, [value]);
  return <>{count}{suffix}</>;
}

export function Stats() {
  const stats = [{ value: 9, suffix: "+", label: "Business Sectors" }, { value: 50, suffix: "+", label: "Projects Delivered" }, { value: 100, suffix: "+", label: "Happy Clients" }, { value: 15, suffix: "+", label: "Years Combined Experience" }];
  return (
    <div className="grid grid-cols-2 divide-x divide-y divide-white/15 overflow-hidden rounded-[26px] border border-white/10 bg-white/10 sm:grid-cols-4 sm:divide-y-0">
      {stats.map((stat) => <div key={stat.label} className="group px-5 py-6 sm:px-6 sm:py-7"><div className="flex items-start justify-between"><p className="text-3xl font-semibold tracking-[-0.06em] text-white sm:text-4xl"><Counter value={stat.value} suffix={stat.suffix} /></p><ArrowUpRight className="h-4 w-4 text-[#75DAB2] opacity-0 transition group-hover:opacity-100" aria-hidden="true" /></div><p className="mt-2 text-[11px] font-semibold uppercase leading-4 tracking-[0.12em] text-white/60">{stat.label}</p></div>)}
    </div>
  );
}
