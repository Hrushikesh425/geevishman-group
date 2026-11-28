"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bot,
  Building2,
  Check,
  ChevronDown,
  Cloud,
  Compass,
  Database,
  Code2,
  Link2,
  Network,
  Rocket,
  ShieldCheck,
  Settings2,
  Smartphone,
  Sparkles,
  Target,
  Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { FaqItem } from "@/lib/data";
import { getSector, itFaqs, itIndustries, techStack, whyChooseIT } from "@/lib/data";
import styles from "./it-sector-cinematic.module.css";

const motionTokens = {
  ease: "power3.out",
  reveal: "power4.out",
  scrub: 1.1,
  fast: 0.55,
  standard: 0.9,
  slow: 1.25,
  stagger: 0.075,
};

const storyStates: Array<{ number: string; title: string; text: string; bullets: string[]; icon: LucideIcon }> = [
  { number: "01", title: "Disconnected Operations", text: "Sales, operations, finance, inventory, and customer data live in isolated systems.", bullets: ["Separate business systems", "Manual handoffs", "Weak visibility"], icon: Building2 },
  { number: "02", title: "Connected Systems", text: "APIs, workflows, and centralized data create one operational picture.", bullets: ["Systems linked by APIs", "Shared data foundation", "Fewer handoff gaps"], icon: Link2 },
  { number: "03", title: "Intelligent Automation", text: "AI insights and automated workflows activate around the decisions that matter.", bullets: ["AI-assisted decisions", "Automated workflows", "Live alerts and signals"], icon: Bot },
  { number: "04", title: "Scalable Intelligent Enterprise", text: "The business becomes secure, measurable, and ready to grow with confidence.", bullets: ["Unified enterprise view", "Secure architecture", "Performance that scales"], icon: Network },
];

const enterpriseLayers: Array<{ level: string; title: string; description: string; points: string[]; icon: LucideIcon }> = [
  { level: "01", title: "Infrastructure Layer", description: "The secure, observable foundation everything else runs on.", points: ["Cloud infrastructure", "Containers & Kubernetes", "Security & identity", "Monitoring & observability"], icon: Cloud },
  { level: "02", title: "Data Layer", description: "Reliable movement and visibility for every important business signal.", points: ["Data pipelines", "Data warehouse", "Real-time analytics", "Business intelligence"], icon: Database },
  { level: "03", title: "Automation & Integration", description: "The operating layer that connects systems and removes repetitive work.", points: ["Workflow automation", "API integrations", "Event-driven processes", "N8N & enterprise integrations"], icon: Workflow },
  { level: "04", title: "Intelligence Layer", description: "Decision support that turns enterprise data into useful momentum.", points: ["GenAI assistants", "Predictive models", "Computer vision", "Decision intelligence"], icon: Bot },
  { level: "05", title: "Experience Layer", description: "The interfaces people use to act on the intelligence underneath.", points: ["Web platforms", "Mobile apps", "Customer portals", "Admin dashboards"], icon: Smartphone },
];

const problemSolutions: Array<{ problem: string; context: string; solution: string; detail: string; icon: LucideIcon }> = [
  { problem: "Manual processes and disconnected tools", context: "Disconnected systems and manual work", solution: "Integrated automation and workflow systems", detail: "We connect the work so teams can spend less time moving information and more time moving the business.", icon: Workflow },
  { problem: "Slow decision-making", context: "Slow decision-making caused by scattered data", solution: "Real-time analytics and AI-powered insights", detail: "A trusted intelligence layer turns scattered signals into a shared operating picture.", icon: BarChart3 },
  { problem: "Scalability issues", context: "Digital products that cannot scale with demand", solution: "Cloud-native, secure, and scalable architecture", detail: "We create a technical foundation that can grow without making every next release a reinvention.", icon: Cloud },
  { problem: "Poor customer experience", context: "Security, reliability, and delivery uncertainty", solution: "Modern web, mobile, and enterprise software solutions", detail: "Useful digital products make complex journeys feel simpler, faster, and more dependable.", icon: Smartphone },
];

const timelineSteps = [
  { title: "Discovery & Strategy", short: "Understand", text: "We understand your business, users, and technical landscape through workshops, stakeholder interviews, and competitive analysis." },
  { title: "Design & Architecture", short: "Plan", text: "Our UX designers and architects shape intuitive, scalable, secure systems and validate the major decisions early." },
  { title: "Agile Development", short: "Execute", text: "Two-week sprints, continuous delivery, demos, and retrospectives keep progress transparent and adaptable." },
  { title: "Testing & QA", short: "Quality Check", text: "Automated suites, exploratory testing, performance benchmarks, and security reviews run alongside development." },
  { title: "Deployment & Support", short: "Support & Grow", text: "We provide monitored releases, zero-downtime practices, and dedicated post-launch support." },
];

function IconBadge({ icon: Icon, className = "" }: { icon: LucideIcon; className?: string }) {
  return <span className={`${styles.iconBadge} ${className}`}><Icon aria-hidden="true" /></span>;
}

function NeuralNetwork({ compact = false, idPrefix = "main" }: { compact?: boolean; idPrefix?: string }) {
  const lineId = `${idPrefix}-network-line`;
  const glowId = `${idPrefix}-network-glow`;
  return (
    <svg className={compact ? styles.networkCompact : styles.network} viewBox="0 0 640 480" role="img" aria-label="Abstract intelligent enterprise network">
      <defs>
        <linearGradient id={lineId} x1="0" x2="1">
          <stop offset="0" stopColor="#0B3D91" stopOpacity=".16" />
          <stop offset=".52" stopColor="#0E9F6E" stopOpacity=".85" />
          <stop offset="1" stopColor="#0B3D91" stopOpacity=".18" />
        </linearGradient>
        <filter id={glowId} x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="7" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <g className={styles.networkLines} fill="none" stroke={`url(#${lineId})`} strokeWidth="1.4" pathLength="1">
        <path d="M92 126 C180 60 208 170 290 122 S420 52 548 122" />
        <path d="M92 126 C164 208 220 214 290 122 S428 196 548 122" />
        <path d="M92 344 C180 260 220 318 290 122 S430 268 548 344" />
        <path d="M92 344 C194 416 240 338 330 354 S454 286 548 344" />
        <path d="M290 122 C310 190 308 278 330 354" />
      </g>
      <g className={styles.networkNodes} filter={`url(#${glowId})`}>
        {[[92,126,"#0B3D91"],[290,122,"#0E9F6E"],[548,122,"#0B3D91"],[92,344,"#0E9F6E"],[330,354,"#0B3D91"],[548,344,"#0E9F6E"]].map(([cx, cy, fill], index) => <g key={`${cx}-${cy}`} className={styles.networkNode} style={{ "--node-delay": `${index * 0.34}s` } as CSSProperties}><circle cx={cx as number} cy={cy as number} r={index === 1 ? 11 : 7} fill={fill as string} fillOpacity=".9" /><circle cx={cx as number} cy={cy as number} r={index === 1 ? 22 : 15} fill="none" stroke={fill as string} strokeOpacity=".2" /></g>)}
      </g>
      <g className={styles.networkParticles} fill="#0E9F6E">
        <circle cx="168" cy="138" r="3" /><circle cx="400" cy="120" r="3" /><circle cx="250" cy="230" r="2.5" /><circle cx="427" cy="282" r="3" />
      </g>
    </svg>
  );
}

function EnterpriseDashboard({ compact = false }: { compact?: boolean }) {
  return <div className={compact ? styles.dashboardCompact : styles.dashboardVisual} role="img" aria-label="Enterprise AI infrastructure dashboard"><div className={styles.dashboardHeader}><span className={styles.dashboardBrand}><span className={styles.dashboardBrandMark}>G<span>G</span></span><b>Intelligence Control</b></span><span className={styles.dashboardLive}><i /> Live systems</span></div><div className={styles.dashboardBody}><div className={styles.dashboardRail}><span className={styles.dashboardRailActive}><BarChart3 /></span><span><Workflow /></span><span><ShieldCheck /></span><span><Settings2 /></span></div><div className={styles.dashboardMain}><div className={styles.dashboardHeading}><div><small>Enterprise command center</small><strong>Good morning, operations team</strong></div><span className={styles.dashboardDate}>Today · 09:42</span></div><div className={styles.dashboardMetrics}><span><small>Automations</small><b>128</b><i>+18.4%</i></span><span><small>Data health</small><b>99.8%</b><i>Stable</i></span><span><small>AI decisions</small><b>2.4k</b><i>+32.1%</i></span></div><div className={styles.dashboardGrid}><div className={styles.dashboardChart}><div className={styles.dashboardSubhead}><b>Operational signal flow</b><span>Last 30 days</span></div><div className={styles.dashboardChartArea}><div className={styles.dashboardBars}><i /><i /><i /><i /><i /><i /><i /><i /></div><svg viewBox="0 0 300 94" preserveAspectRatio="none" aria-hidden="true"><path d="M0 78 C35 74 39 52 72 58 S104 64 130 41 S171 55 196 30 S241 36 300 10" /></svg></div></div><div className={styles.dashboardWorkflow}><div className={styles.dashboardSubhead}><b>Automation health</b><span>4 active</span></div><div className={styles.workflowItem}><span className={styles.workflowIcon}><Database /></span><div><b>Data pipeline</b><small>Synced 2m ago</small></div><i className={styles.workflowGood}>Healthy</i></div><div className={styles.workflowItem}><span className={styles.workflowIcon}><Bot /></span><div><b>AI assistant</b><small>38 decisions today</small></div><i className={styles.workflowGood}>Active</i></div><div className={styles.workflowItem}><span className={styles.workflowIcon}><Cloud /></span><div><b>Cloud services</b><small>All regions online</small></div><i className={styles.workflowGood}>99.9%</i></div></div></div></div></div></div>;
}

function TransformationStage({ stage }: { stage: number }) {
  if (stage === 0) return <div className={styles.transformationStage}><div className={styles.systemGrid}>{["Sales", "Operations", "Finance", "Inventory", "Customer data"].map((label, index) => <div className={styles.systemCard} key={label} style={{ "--card-delay": `${index * 0.12}s` } as CSSProperties}><span><Database /></span><b>{label}</b><small>Isolated</small></div>)}</div><div className={styles.weakConnections}><i /><i /><i /></div></div>;
  if (stage === 1) return <div className={styles.transformationStage}><svg className={styles.connectionMap} viewBox="0 0 500 300" aria-hidden="true"><path d="M130 68 C175 70 205 105 225 130" /><path d="M370 68 C325 70 295 105 275 130" /><path d="M160 235 C185 214 210 178 225 164" /><path d="M340 235 C315 214 290 178 275 164" /></svg><div className={`${styles.systemGrid} ${styles.systemGridConnected}`}>{["Sales", "Operations", "Finance", "Inventory", "Customer data"].map((label, index) => <div className={styles.systemCard} key={label} style={{ "--card-delay": `${index * 0.12}s` } as CSSProperties}><span><Database /></span><b>{label}</b><small>Connected</small></div>)}</div><div className={styles.integrationCore}><Link2 /><span>Unified data</span></div></div>;
  if (stage === 2) return <div className={styles.transformationStage}><div className={styles.automationBase}><div className={styles.systemPill}><Workflow /><span>Workflows</span></div><div className={styles.systemPill}><Database /><span>Data layer</span></div><div className={styles.systemPill}><ShieldCheck /><span>Secure APIs</span></div></div><div className={styles.aiHalo}><Bot /><b>AI layer</b><small>Insights · alerts · actions</small></div><div className={styles.alertSignal}><i /> 12 decisions automated today</div></div>;
  return <div className={styles.transformationStage}><EnterpriseDashboard compact /></div>;
}

function SectionIntro({ eyebrow, title, description, align = "left" }: { eyebrow: string; title: string; description: string; align?: "left" | "center" }) {
  return <div className={`${styles.sectionIntro} ${align === "center" ? styles.sectionIntroCenter : ""}`} data-it-reveal><span className={styles.eyebrow}>{eyebrow}</span><h2>{title}</h2><p>{description}</p></div>;
}

function FAQScene({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  return <div className={styles.faqList} data-it-reveal>{items.map((item, index) => { const open = openIndex === index; return <div className={`${styles.faqItem} ${open ? styles.faqItemOpen : ""}`} key={item.question}><button type="button" aria-expanded={open} onClick={() => setOpenIndex(open ? null : index)}><span>{item.question}</span><span className={styles.faqIcon} aria-hidden="true"><ChevronDown /></span></button><div className={styles.faqAnswer}><div><p>{item.answer}</p></div></div></div>; })}</div>;
}

export function ITCinematicExperience() {
  const sector = getSector("it");
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const documentElement = document.documentElement;
    const previousOverflowX = documentElement.style.overflowX;
    documentElement.style.overflowX = "hidden";
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return () => { documentElement.style.overflowX = previousOverflowX; };

    let disposed = false;
    let cleanupMotion: (() => void) | undefined;

    void (async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger);

      const cleanups: Array<() => void> = [];
      const context = gsap.context(() => {
      const mm = gsap.matchMedia();

      const setupHero = () => {
        const hero = root.querySelector<HTMLElement>(`[data-it-hero]`);
        if (!hero) return;
        const intro = gsap.timeline({ defaults: { ease: motionTokens.reveal } });
        intro.fromTo(hero.querySelectorAll<HTMLElement>("[data-it-hero-badge], [data-it-hero-line], [data-it-hero-support], [data-it-hero-actions], [data-it-hero-proof]"), { y: 28, autoAlpha: 0, filter: "blur(12px)" }, { y: 0, autoAlpha: 1, filter: "blur(0px)", duration: motionTokens.standard, stagger: motionTokens.stagger }, 0.1);
        intro.fromTo(hero.querySelector<HTMLElement>("[data-it-hero-art]"), { y: 24, scale: 0.96, autoAlpha: 0 }, { y: 0, scale: 1, autoAlpha: 1, duration: motionTokens.slow }, 0.26);
        const art = hero.querySelector<HTMLElement>("[data-it-hero-art]");
        const stage = hero.querySelector<HTMLElement>("[data-it-hero-stage]");
        if (art && stage) {
          const moveX = gsap.quickTo(art, "x", { duration: 0.65, ease: "power3.out" });
          const moveY = gsap.quickTo(art, "y", { duration: 0.65, ease: "power3.out" });
          const onMove = (event: PointerEvent) => { const bounds = stage.getBoundingClientRect(); moveX(((event.clientX - bounds.left) / bounds.width - 0.5) * 18); moveY(((event.clientY - bounds.top) / bounds.height - 0.5) * 14); };
          const onLeave = () => { moveX(0); moveY(0); };
          stage.addEventListener("pointermove", onMove, { passive: true });
          stage.addEventListener("pointerleave", onLeave, { passive: true });
          cleanups.push(() => { stage.removeEventListener("pointermove", onMove); stage.removeEventListener("pointerleave", onLeave); });
        }
        gsap.to(hero.querySelector<HTMLElement>("[data-it-hero-art]"), { y: -72, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: 1.15 } });
      };

      const setupStory = (desktop: boolean) => {
        const section = root.querySelector<HTMLElement>("[data-it-story]");
        const pin = root.querySelector<HTMLElement>("[data-it-story-pin]");
        if (!section || !pin) return;
        const copyStates = gsap.utils.toArray<HTMLElement>("[data-it-story-copy-state]", section);
        const visualStates = gsap.utils.toArray<HTMLElement>("[data-it-story-visual-state]", section);
        if (!desktop) {
          [...copyStates, ...visualStates].forEach((state) => gsap.fromTo(state, { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: motionTokens.standard, scrollTrigger: { trigger: state, start: "top 88%", once: true } }));
          return;
        }
        const stepDuration = 0.9;
        const timeline = gsap.timeline({ scrollTrigger: { trigger: section, pin, start: "top top", end: () => `+=${Math.max(620, Math.min(1080, section.offsetHeight - pin.offsetHeight))}`, scrub: motionTokens.scrub, invalidateOnRefresh: true, anticipatePin: 1 } });
        timeline.set([...copyStates, ...visualStates], { autoAlpha: 0, y: 20, filter: "blur(8px)" });
        copyStates.forEach((copy, index) => {
          const visual = visualStates[index];
          const start = index * stepDuration;
          if (index > 0) timeline.to(copyStates[index - 1], { autoAlpha: 0, y: -16, filter: "blur(7px)", duration: .22 }, start).to(visualStates[index - 1], { autoAlpha: 0, scale: .97, filter: "blur(7px)", duration: .22 }, start);
          timeline.to(copy, { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: .34 }, start + .12).to(visual, { autoAlpha: 1, y: 0, scale: 1, filter: "blur(0px)", duration: .42 }, start + .08);
        });
      };

      const setupVision = (desktop: boolean) => {
        const section = root.querySelector<HTMLElement>("[data-it-vision]");
        const pin = root.querySelector<HTMLElement>("[data-it-vision-pin]");
        if (!section || !pin) return;
        const vision = section.querySelector<HTMLElement>("[data-it-vision-card='vision']");
        const mission = section.querySelector<HTMLElement>("[data-it-vision-card='mission']");
        if (!desktop) {
          gsap.fromTo([vision, mission], { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.18, duration: motionTokens.standard, scrollTrigger: { trigger: section, start: "top 80%", once: true } });
          return;
        }
        const timeline = gsap.timeline({ scrollTrigger: { trigger: section, pin, start: "top top", end: () => `+=${Math.max(500, Math.min(820, section.offsetHeight - pin.offsetHeight))}`, scrub: motionTokens.scrub, invalidateOnRefresh: true } });
        timeline.set(mission, { autoAlpha: 0, y: 28, filter: "blur(12px)" }).to(vision, { autoAlpha: 0, y: -26, filter: "blur(10px)", duration: 0.72 }).to(mission, { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 0.72 }, "-=0.32").to(section.querySelector("[data-it-vision-glow]"), { scale: 1.3, autoAlpha: 0.7, backgroundColor: "#0E9F6E", duration: .7 }, "<");
      };

      const setupProblems = (desktop: boolean) => {
        const section = root.querySelector<HTMLElement>("[data-it-problems]");
        const pin = root.querySelector<HTMLElement>("[data-it-problem-pin]");
        if (!section || !pin) return;
        const rows = gsap.utils.toArray<HTMLElement>("[data-it-problem-row]", section);
        if (!desktop) {
          rows.forEach((row) => gsap.fromTo(row, { y: 26, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: motionTokens.standard, scrollTrigger: { trigger: row, start: "top 86%", once: true } }));
          return;
        }
        const timeline = gsap.timeline({ scrollTrigger: { trigger: section, pin, start: "top top", end: () => `+=${Math.max(620, Math.min(1050, section.offsetHeight - pin.offsetHeight))}`, scrub: motionTokens.scrub, invalidateOnRefresh: true } });
        rows.forEach((row, index) => { const solution = row.querySelector<HTMLElement>("[data-it-solution]"); const progress = row.querySelector<HTMLElement>("[data-it-problem-progress]"); timeline.to(row, { autoAlpha: 1, duration: 0.18 }, index * .82).to(solution, { y: 0, autoAlpha: 1, filter: "blur(0px)", duration: 0.52 }, index * .82 + 0.1).to(progress, { scaleX: 1, duration: 0.52 }, index * .82 + 0.12); });
      };

      const setupAIShowcase = (desktop: boolean) => {
        const section = root.querySelector<HTMLElement>("[data-it-stack-showcase]");
        const pin = root.querySelector<HTMLElement>("[data-it-stack-pin]");
        if (!section || !pin) return;
        const layers = gsap.utils.toArray<HTMLElement>("[data-it-stack-layer]", section);
        if (!desktop) {
          layers.forEach((layer) => gsap.fromTo(layer, { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: motionTokens.standard, scrollTrigger: { trigger: layer, start: "top 88%", once: true } }));
          return;
        }
        const timeline = gsap.timeline({ scrollTrigger: { trigger: section, pin, start: "top top", end: () => `+=${Math.max(700, Math.min(1150, section.offsetHeight - pin.offsetHeight))}`, scrub: motionTokens.scrub, invalidateOnRefresh: true } });
        timeline.set(layers, { autoAlpha: 0, y: 26, scale: .96, filter: "blur(8px)" });
        layers.forEach((layer, index) => timeline.to(layer, { autoAlpha: 1, y: 0, scale: 1, filter: "blur(0px)", duration: .58 }, index * .7));
        timeline.to(section.querySelector("[data-it-stack-flow]"), { scaleY: 1, duration: 3.4 }, 0);
      };

      const setupIndustries = (desktop: boolean) => {
        const section = root.querySelector<HTMLElement>("[data-it-industries]");
        const pin = root.querySelector<HTMLElement>("[data-it-industry-pin]");
        if (!section || !pin) return;
        const panels = gsap.utils.toArray<HTMLElement>("[data-it-industry-panel]", section);
        const cards = gsap.utils.toArray<HTMLElement>("[data-it-industry-card]", section);
        if (!desktop) {
          cards.forEach((card) => gsap.fromTo(card, { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: motionTokens.standard, scrollTrigger: { trigger: card, start: "top 88%", once: true } }));
          return;
        }
        const timeline = gsap.timeline({ scrollTrigger: { trigger: section, pin, start: "top top", end: () => `+=${Math.max(680, Math.min(1050, section.offsetHeight - pin.offsetHeight))}`, scrub: motionTokens.scrub, invalidateOnRefresh: true } });
        timeline.set(panels, { autoAlpha: 0, x: 28, filter: "blur(12px)" }).set(panels[0], { autoAlpha: 1, x: 0, filter: "blur(0px)" }); panels.forEach((panel, index) => { if (index > 0) timeline.to(panels[index - 1], { autoAlpha: 0, x: -18, filter: "blur(8px)", duration: 0.26 }, index * 0.85).fromTo(panel, { autoAlpha: 0, x: 28, filter: "blur(12px)" }, { autoAlpha: 1, x: 0, filter: "blur(0px)", duration: 0.4 }, index * 0.85 + 0.18); timeline.to(cards[index], { color: "#0B3D91", borderColor: "#0E9F6E", y: -5, duration: 0.32 }, index * 0.85); });
      };

      const setupTimeline = (desktop: boolean) => {
        const section = root.querySelector<HTMLElement>("[data-it-timeline]");
        const pin = root.querySelector<HTMLElement>("[data-it-timeline-pin]");
        if (!section || !pin) return;
        const items = gsap.utils.toArray<HTMLElement>("[data-it-timeline-step]", section);
        const fills = gsap.utils.toArray<HTMLElement>("[data-it-timeline-fill]", section);
        const rail = section.querySelector<HTMLElement>("[data-it-timeline-rail]");
        if (!desktop) {
          items.forEach((item) => gsap.fromTo(item, { y: 22, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: motionTokens.standard, scrollTrigger: { trigger: item, start: "top 86%", once: true } }));
          return;
        }
        const timeline = gsap.timeline({ scrollTrigger: { trigger: section, pin, start: "top top", end: () => `+=${Math.max(620, Math.min(930, section.offsetHeight - pin.offsetHeight))}`, scrub: motionTokens.scrub, invalidateOnRefresh: true } });
        timeline.to(rail, { scaleY: 1, duration: 4.2 }, 0);
        items.forEach((item, index) => { timeline.to(item, { autoAlpha: 1, scale: 1, x: 0, duration: 0.45 }, index * 0.9).to(fills[index], { scaleY: 1, duration: 0.6 }, index * 0.9 + 0.12); });
      };

      setupHero();
      mm.add("(min-width: 900px)", () => { setupStory(true); setupVision(true); setupProblems(true); setupAIShowcase(true); setupIndustries(true); setupTimeline(true); });
      mm.add("(max-width: 899px)", () => { setupStory(false); setupVision(false); setupProblems(false); setupAIShowcase(false); setupIndustries(false); setupTimeline(false); });
      cleanups.push(() => mm.revert());
      requestAnimationFrame(() => ScrollTrigger.refresh());
      }, rootRef);

      cleanupMotion = () => {
        cleanups.forEach((cleanup) => cleanup());
        context.revert();
      };
    })();

    return () => {
      disposed = true;
      cleanupMotion?.();
      documentElement.style.overflowX = previousOverflowX;
    };
  }, []);

  if (!sector) return null;

  return (
    <div ref={rootRef} className={`${styles.root} sector-page sector-page-it`} data-it-cinematic-page data-sector="it">
      <section className={styles.hero} data-it-hero>
        <div className={styles.heroMesh} aria-hidden="true" />
        <div className="container-shell">
          <div className={styles.heroLayout}>
            <div className={styles.heroCopy}>
              <span className={styles.eyebrow} data-it-hero-badge><Code2 aria-hidden="true" /> Geevishman IT Division</span>
              <h1><span data-it-hero-line>AI Infrastructure &amp;</span><span data-it-hero-line><em>Software Solutions</em></span><span data-it-hero-line>for Modern Enterprises</span></h1>
              <p data-it-hero-support>We help businesses modernize operations, automate workflows, and scale confidently with secure AI and software solutions.</p>
              <div className={styles.heroActions} data-it-hero-actions><Link className={styles.primaryButton} href="/contact">Discuss Your Project <ArrowRight aria-hidden="true" /></Link><Link className={styles.secondaryButton} href="#ai-infrastructure">Explore IT Services <ArrowUpRight aria-hidden="true" /></Link></div>
              <div className={styles.heroProof} data-it-hero-proof><span>AI-Native Engineering</span><span>Enterprise Security</span><span>Scalable Architecture</span></div>
            </div>
            <div className={styles.heroStage} data-it-hero-stage>
              <div className={styles.heroArt} data-it-hero-art><EnterpriseDashboard /></div>
              <span className={styles.heroScroll}><ArrowDown aria-hidden="true" /><span>Scroll to enter the intelligence layer</span></span>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.storySection} data-it-story>
        <div className="container-shell"><div className={styles.storyPin} data-it-story-pin><div className={styles.storyCopy} data-it-reveal><span className={styles.eyebrow}>The Journey From Disconnected Operations</span><h2>One Partner. Complete Digital Transformation.</h2><div className={styles.storyCopyStates}>{storyStates.map((state) => { const Icon = state.icon; return <article className={styles.storyCopyState} data-it-story-copy-state key={state.number}><div className={styles.storyStateLabel}><span>{state.number} / 04</span><Icon aria-hidden="true" /></div><h3>{state.title}</h3><p>{state.text}</p><ul>{state.bullets.map((bullet) => <li key={bullet}><Check aria-hidden="true" />{bullet}</li>)}</ul></article>; })}</div><span className={styles.storyCounter}>01 <i /> 04</span></div><div className={styles.storyVisual}><div className={styles.storyVisualHeader}><span>Enterprise transformation map</span><span>IT / 04 stages</span></div><div className={styles.storyVisualStates}>{storyStates.map((_, index) => <div className={styles.storyVisualState} data-it-story-visual-state key={index}><TransformationStage stage={index} /></div>)}</div><div className={styles.storyVisualFooter}><span>Disconnected operations</span><i /><span>Intelligent enterprise</span></div></div></div></div>
      </section>

      <section id="vision-mission" className={styles.visionSection} data-it-vision><div className="container-shell"><div className={styles.visionPin} data-it-vision-pin><div className={styles.visionBackground} data-it-vision-glow /><div className={styles.visionIntro} data-it-reveal><span className={styles.eyebrow}><Compass aria-hidden="true" /> Our Direction</span><h2>The north star for technology that moves the business forward.</h2><p>Clear direction, thoughtful architecture, and delivery discipline turn ambition into a system people can trust.</p></div><div className={styles.visionCards}><article className={styles.visionCard} data-it-vision-card="vision"><div className={styles.visionCardIcon}><Target aria-hidden="true" /></div><span>Our Vision</span><h3>To become a trusted technology partner that helps organizations become intelligent, automated, and digitally future-ready.</h3><small>01 / Direction</small></article><article className={styles.visionCard + " " + styles.visionCardMission} data-it-vision-card="mission"><div className={styles.visionCardIcon}><Rocket aria-hidden="true" /></div><span>Our Mission</span><h3>To deliver secure, scalable, and innovative AI and software solutions that solve real business problems and create measurable value.</h3><small>02 / Delivery</small></article></div></div></div></section>

      <section id="problem-solution" className={styles.problemSection} data-it-problems><div className="container-shell"><div className={styles.problemPin} data-it-problem-pin><SectionIntro eyebrow="How Geevishman solves problems" title="From friction to forward motion." description="The right digital system does more than remove a bottleneck. It gives the next decision a stronger foundation." align="center" /><div className={styles.problemList}>{problemSolutions.map((item, index) => { const Icon = item.icon; return <article className={styles.problemRow} data-it-problem-row key={item.problem}><div className={styles.problemMeta}><span>0{index + 1}</span><div className={styles.problemLine}><i data-it-problem-progress /></div></div><div className={styles.problemContent}><div className={styles.problemSide}><Icon aria-hidden="true" /><span>Challenge</span><h3>{item.problem}</h3><small>Existing signal: {item.context}</small></div><ArrowRight className={styles.problemArrow} aria-hidden="true" /><div className={styles.solutionSide} data-it-solution><Icon aria-hidden="true" /><span>Geevishman solution</span><h3>{item.solution}</h3><p>{item.detail}</p></div></div></article>; })}</div></div></div></section>

      <section id="ai-infrastructure" className={styles.aiSection} data-it-stack-showcase><div className="container-shell"><div className={styles.aiPin} data-it-stack-pin><SectionIntro eyebrow="Geevishman Intelligent Enterprise Stack" title="Build the full technology foundation behind modern enterprise." description="Five connected layers bring infrastructure, data, automation, intelligence, and experience into one dependable operating system." /><Link className={styles.sectionAction} href="/contact">Discuss Your Project <ArrowRight aria-hidden="true" /></Link><div className={styles.stackArchitecture}><div className={styles.stackFlow}><span data-it-stack-flow /></div><div className={styles.stackLayers}>{enterpriseLayers.map((layer) => { const Icon = layer.icon; return <article className={styles.stackLayer} data-it-stack-layer key={layer.level}><div className={styles.stackLayerMeta}><span>{layer.level}</span><Icon aria-hidden="true" /></div><div className={styles.stackLayerCopy}><h3>{layer.title}</h3><p>{layer.description}</p></div><ul>{layer.points.map((point) => <li key={point}><Check aria-hidden="true" />{point}</li>)}</ul></article>; })}</div><div className={styles.stackSignal}><Sparkles aria-hidden="true" /><span>Business intelligence in motion</span><strong>Signals rise. Decisions compound.</strong></div></div></div></div></section>

      <section className={styles.whySection}><div className="container-shell"><SectionIntro eyebrow="Why choose our IT division" title="Technology expertise with business judgment." description="Strong engineering matters. So does knowing what not to build, when to simplify, and how to make the result useful." align="center" /><div className={styles.whyGrid}>{whyChooseIT.map((item) => { const Icon = item.icon; return <article className={styles.whyCard} data-it-reveal key={item.title}><IconBadge icon={Icon} /><h3>{item.title}</h3><p>{item.description}</p></article>; })}</div></div></section>

      <section id="clients" className={styles.industrySection} data-it-industries><div className="container-shell"><div className={styles.industryPin} data-it-industry-pin><SectionIntro eyebrow="Sectors we serve" title="Technology that respects the world it enters." description="We bring domain-aware product thinking to the environments where reliability, trust, and outcomes matter most." align="center" /><div className={styles.industryLayout}><div className={styles.industryCards}>{itIndustries.map((industry, index) => { const Icon = industry.icon; return <article className={styles.industryCard} data-it-industry-card key={industry.title}><span>0{index + 1}</span><Icon aria-hidden="true" /><h3>{industry.title}</h3></article>; })}</div><div className={styles.industryFeature}>{itIndustries.map((industry) => { const Icon = industry.icon; return <article className={styles.industryPanel} data-it-industry-panel key={industry.title}><IconBadge icon={Icon} /><span>Industry intelligence</span><h3>{industry.title}</h3><p>{industry.description}</p><div className={styles.panelRule} /></article>; })}</div></div></div></div></section>

      <section className={styles.stackSection}><div className="container-shell"><SectionIntro eyebrow="Our technology stack" title="The right tools for the job in front of you." description="We stay fluent across the modern stack so technology decisions stay focused on outcomes, not fashion." align="center" /><div className={styles.stackGrid}>{techStack.map((stack) => { const Icon = stack.icon; return <article className={styles.stackCard} data-it-reveal key={stack.title}><div><IconBadge icon={Icon} /><h3>{stack.title}</h3></div><ul>{stack.items.map((item) => <li key={item}><Check aria-hidden="true" />{item}</li>)}</ul></article>; })}</div></div></section>

      <section id="timeline" className={styles.timelineSection} data-it-timeline><div className="container-shell"><div className={styles.timelinePin} data-it-timeline-pin><SectionIntro eyebrow="How we work" title="A transparent rhythm from first signal to lasting scale." description="Five stages keep the work visible, focused, and ready to adapt as the business learns." align="center" /><div className={styles.timelineLayout}><div className={styles.timelineRail}><span data-it-timeline-rail /></div><div className={styles.timelineSteps}>{timelineSteps.map((step, index) => <article className={styles.timelineStep} data-it-timeline-step key={step.title}><div className={styles.timelineNumber}>0{index + 1}<i data-it-timeline-fill /></div><div><span>{step.short}</span><h3>{step.title}</h3><p>{step.text}</p></div></article>)}</div></div></div></div></section>

      <section id="faq" className={styles.faqSection}><div className="container-shell"><div className={styles.faqLayout}><div className={styles.faqIntro} data-it-reveal><span className={styles.eyebrow}>IT FAQ</span><h2>Good technology conversations start with good questions.</h2><p>We make the unknown visible early, so your team can make confident decisions about scope, risk, and next steps.</p><Link className={styles.secondaryButton} href="/contact">Talk to an expert <ArrowUpRight aria-hidden="true" /></Link></div><FAQScene items={itFaqs} /></div></div></section>

      <section className={styles.ctaSection} data-it-cta><div className={styles.ctaMesh} aria-hidden="true"><NeuralNetwork compact /></div><div className="container-shell"><div className={styles.ctaInner} data-it-reveal><span className={styles.eyebrow}><Sparkles aria-hidden="true" /> Future-ready by design</span><h2>Ready to Build Your AI or Software Solution?</h2><p>Share your idea or business challenge, and our IT team will help you plan the right solution.</p><Link className={styles.primaryButton} href="/contact">Contact Us <ArrowRight aria-hidden="true" /></Link></div></div></section>
    </div>
  );
}
