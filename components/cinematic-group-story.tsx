"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, Building2, Cpu, Factory, Globe2, GraduationCap, Layers3 } from "lucide-react";
import styles from "./cinematic-group-story.module.css";

const scenes = [
  { number: "01", title: "Technology", statement: "Intelligence that moves business forward.", description: "AI infrastructure, software, and digital systems built around the decisions that matter.", icon: Cpu, color: "#0B3D91", visual: "dataNetwork" },
  { number: "02", title: "Industry", statement: "Practical capability, made dependable.", description: "From printing and engineering to infrastructure, we turn complex work into clear execution.", icon: Factory, color: "#B57911", visual: "industryGrid" },
  { number: "03", title: "Education", statement: "Progress people can feel.", description: "Learning environments and skill pathways that make the next step more visible.", icon: GraduationCap, color: "#7651C8", visual: "learningPath" },
  { number: "04", title: "Trade", statement: "Connecting opportunity to movement.", description: "Sourcing, logistics, and market coordination that help ideas travel further.", icon: Globe2, color: "#087E8B", visual: "tradeRoute" },
  { number: "05", title: "Infrastructure", statement: "Foundations for what comes next.", description: "Long-term thinking, coordinated delivery, and projects designed to keep serving people.", icon: Building2, color: "#315C91", visual: "cityLayers" },
];

export function CinematicGroupStory() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let disposed = false;
    let context: { revert: () => void } | null = null;

    void (async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger);
      context = gsap.context(() => {
        const media = gsap.matchMedia();
        media.add("(min-width: 768px)", () => {
          const panels = gsap.utils.toArray<HTMLElement>("[data-group-story-panel]");
          gsap.set(panels.slice(1), { autoAlpha: 0, y: 42, scale: 0.94, filter: "blur(12px)" });
          const timeline = gsap.timeline({ scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: 1.1, invalidateOnRefresh: true } });
          panels.forEach((panel, index) => {
            const position = index;
            timeline.to(panel, { autoAlpha: 1, y: 0, scale: 1, filter: "blur(0px)", duration: 0.38, ease: "power3.out" }, position);
            timeline.to(panel, { autoAlpha: 0, y: -34, scale: 1.035, filter: "blur(9px)", duration: 0.32, ease: "power2.in" }, position + 0.78);
          });
        });
      }, root);
    })();

    return () => {
      disposed = true;
      context?.revert();
    };
  }, []);

  return (
    <section ref={rootRef} className={`${styles.scene} border-y border-[#E3EAF2] bg-[#F8FAFC]`}>
      <div className={styles.sticky}>
        <div className="container-shell grid min-h-[calc(100vh-76px)] items-center gap-10 py-14 lg:grid-cols-[.72fr_1.28fr] lg:gap-20 lg:py-20">
          <div className="max-w-[480px]">
            <span className="eyebrow eyebrow-green">One group. Many perspectives.</span>
            <h2 data-cinematic-heading className="heading-display mt-5 text-4xl leading-[1.02] sm:text-5xl lg:text-[58px]">One Group.<br /><span className="text-[#0B3D91]">Nine Industries.</span><br />Endless Possibilities.</h2>
            <p className="mt-5 max-w-[420px] text-base leading-7 text-[#6C7F93]">Our divisions are distinct by design, connected by one promise: bring clarity, capability, and care to the work in front of us.</p>
            <div className="mt-8 hidden items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] text-[#7A8CA0] lg:flex"><span className="h-2 w-2 rounded-full bg-[#0E9F6E]" /> Scroll to move through the group</div>
          </div>

          <div className={`${styles.stage} relative min-h-[460px]`}>
            {scenes.map((scene) => {
              const Icon = scene.icon;
              return <article key={scene.number} data-group-story-panel className={`${styles.panel} absolute inset-0 overflow-hidden rounded-[32px] border border-white bg-white p-6 shadow-[0_24px_70px_rgba(15,43,75,0.12)] sm:p-9`} style={{ "--scene-accent": scene.color } as React.CSSProperties}>
                <div className={`${styles.visual} ${styles[scene.visual]}`} aria-hidden="true"><span className={styles.orbit} /><span className={`${styles.orbit} ${styles.orbitTwo}`} /><span className={styles.visualMark}><Icon className="h-7 w-7" /></span><span className={styles.grid} /></div>
                <div className="relative z-10 flex h-full min-h-[410px] flex-col justify-between">
                  <div className="flex items-start justify-between"><span className={styles.number}>{scene.number}</span><span className="flex items-center gap-2 rounded-full border border-[#DDE7F2] bg-white/75 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#7A8CA0] backdrop-blur">Division <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /></span></div>
                  <div className="max-w-[500px]"><span className="text-xs font-bold uppercase tracking-[0.16em]" style={{ color: scene.color }}>{scene.title}</span><h3 className="mt-4 text-4xl font-semibold leading-[1.02] tracking-[-0.07em] text-[#102A43] sm:text-5xl">{scene.statement}</h3><p className="mt-5 max-w-[430px] text-sm leading-7 text-[#6C7F93]">{scene.description}</p></div>
                </div>
              </article>;
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
