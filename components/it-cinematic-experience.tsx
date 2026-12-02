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
  Code2,
  Database,
  Link2,
  Network,
  Settings2,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { FaqItem } from "@/lib/data";
import { getSector, itEngagements, itFaqs, whyChooseIT } from "@/lib/data";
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
  { number: "02", title: "Connected Systems", text: "APIs, workflows, and shared data create one operational picture where it is useful.", bullets: ["Systems linked by APIs", "Shared data where needed", "Fewer handoff gaps"], icon: Link2 },
  { number: "03", title: "Practical Automation", text: "Rules and AI assistance are applied only where they remove a real, repeated task.", bullets: ["Rules-based workflows", "AI assistance where useful", "Alerts for exceptions"], icon: Bot },
  { number: "04", title: "Maintainable Foundation", text: "The system is documented, monitored, and ready to evolve with the business.", bullets: ["Documented handover", "Access and backup plan", "Agreed support arrangement"], icon: Network },
];

const enterpriseLayers: Array<{ level: string; title: string; description: string; points: string[]; icon: LucideIcon }> = [
  { level: "01", title: "Infrastructure Layer", description: "The hosting, access, and monitoring everything else depends on.", points: ["Managed hosting", "Containers where needed", "Access and identity", "Basic monitoring"], icon: Cloud },
  { level: "02", title: "Data Layer", description: "Reliable movement and reporting for the data the business actually uses.", points: ["Data pipelines", "Reporting store", "Data quality checks", "Business reporting"], icon: Database },
  { level: "03", title: "Automation & Integration", description: "The layer that connects systems and removes repeated manual steps.", points: ["Workflow automation", "API integrations", "Scheduled jobs", "Practical integrations"], icon: Workflow },
  { level: "04", title: "Intelligence Layer", description: "Assistance for defined tasks, with human review where it matters.", points: ["AI assistance for defined tasks", "Classification and forecasting", "Human review steps", "Evaluation and monitoring"], icon: Bot },
  { level: "05", title: "Experience Layer", description: "The interfaces people use to act on the system underneath.", points: ["Web platforms", "Mobile apps where needed", "Customer portals", "Admin dashboards"], icon: Smartphone },
];

const problemSolutions: Array<{ problem: string; context: string; solution: string; detail: string; icon: LucideIcon }> = [
  { problem: "Manual processes and disconnected tools", context: "Disconnected systems and manual work", solution: "Connected workflows and practical automation", detail: "We connect the work so teams spend less time moving information between tools.", icon: Workflow },
  { problem: "Slow decision-making", context: "Slow decision-making caused by scattered data", solution: "Reporting shaped around real decisions", detail: "A shared view of the important numbers helps the team act from the same picture.", icon: BarChart3 },
  { problem: "Scalability issues", context: "Digital products that cannot scale with demand", solution: "Architecture planned for the expected load", detail: "We review hosting, data flow, and the likely demand before the product has to carry it.", icon: Cloud },
  { problem: "Poor customer experience", context: "Security, reliability, and delivery uncertainty", solution: "Clearer digital products and journeys", detail: "Useful digital products make complex journeys simpler and more dependable.", icon: Smartphone },
];

const timelineSteps = [
  { title: "Discovery & Strategy", short: "Understand", text: "We understand the business, users, and current systems before recommending a build." },
  { title: "Design & Architecture", short: "Plan", text: "We agree the main technical decisions and user flows early." },
  { title: "Development", short: "Execute", text: "Work is delivered in short, reviewable increments with regular demos." },
  { title: "Testing & QA", short: "Quality Check", text: "We test against agreed scenarios and check performance and security basics." },
  { title: "Deployment & Support", short: "Support & Grow", text: "Releases are planned with a rollback path, monitoring, and an agreed support window." },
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
  return <div className={compact ? styles.dashboardCompact : styles.dashboardVisual} role="img" aria-label="Illustrative dashboard of connected operations"><div className={styles.dashboardHeader}><span className={styles.dashboardBrand}><span className={styles.dashboardBrandMark}>G<span>G</span></span><b>Operations view</b></span><span className={styles.dashboardLive}><i /> Illustrative</span></div><div className={styles.dashboardBody}><div className={styles.dashboardRail}><span className={styles.dashboardRailActive}><BarChart3 /></span><span><Workflow /></span><span><ShieldCheck /></span><span><Settings2 /></span></div><div className={styles.dashboardMain}><div className={styles.dashboardHeading}><div><small>Connected operations</small><strong>Illustrative workspace</strong></div><span className={styles.dashboardDate}>Example layout</span></div><div className={styles.dashboardMetrics}><span><small>Automation</small><b>Connected</b><i>Example</i></span><span><small>Data health</small><b>Monitored</b><i>Example</i></span><span><small>AI support</small><b>Reviewed</b><i>Example</i></span></div><div className={styles.dashboardGrid}><div className={styles.dashboardChart}><div className={styles.dashboardSubhead}><b>Operations overview</b><span>Example view</span></div><div className={styles.dashboardChartArea}><div className={styles.dashboardBars}><i /><i /><i /><i /><i /><i /><i /><i /></div><svg viewBox="0 0 300 94" preserveAspectRatio="none" aria-hidden="true"><path d="M0 78 C35 74 39 52 72 58 S104 64 130 41 S171 55 196 30 S241 36 300 10" /></svg></div></div><div className={styles.dashboardWorkflow}><div className={styles.dashboardSubhead}><b>Workflow status</b><span>Example</span></div><div className={styles.workflowItem}><span className={styles.workflowIcon}><Database /></span><div><b>Data pipeline</b><small>Example status</small></div><i className={styles.workflowGood}>Illustrative</i></div><div className={styles.workflowItem}><span className={styles.workflowIcon}><Bot /></span><div><b>AI assistant</b><small>Human review required</small></div><i className={styles.workflowGood}>Illustrative</i></div><div className={styles.workflowItem}><span className={styles.workflowIcon}><Cloud /></span><div><b>Cloud services</b><small>Example status</small></div><i className={styles.workflowGood}>Illustrative</i></div></div></div></div></div></div>;
}

function TransformationStage({ stage }: { stage: number }) {
  if (stage === 0) return <div className={styles.transformationStage}><div className={styles.systemGrid}>{["Sales", "Operations", "Finance", "Inventory", "Customer data"].map((label, index) => <div className={styles.systemCard} key={label} style={{ "--card-delay": `${index * 0.12}s` } as CSSProperties}><span><Database /></span><b>{label}</b><small>Isolated</small></div>)}</div><div className={styles.weakConnections}><i /><i /><i /></div></div>;
  if (stage === 1) return <div className={styles.transformationStage}><svg className={styles.connectionMap} viewBox="0 0 500 300" aria-hidden="true"><path d="M130 68 C175 70 205 105 225 130" /><path d="M370 68 C325 70 295 105 275 130" /><path d="M160 235 C185 214 210 178 225 164" /><path d="M340 235 C315 214 290 178 275 164" /></svg><div className={`${styles.systemGrid} ${styles.systemGridConnected}`}>{["Sales", "Operations", "Finance", "Inventory", "Customer data"].map((label, index) => <div className={styles.systemCard} key={label} style={{ "--card-delay": `${index * 0.12}s` } as CSSProperties}><span><Database /></span><b>{label}</b><small>Connected</small></div>)}</div><div className={styles.integrationCore}><Link2 /><span>Unified data</span></div></div>;
  if (stage === 2) return <div className={styles.transformationStage}><div className={styles.automationBase}><div className={styles.systemPill}><Workflow /><span>Workflows</span></div><div className={styles.systemPill}><Database /><span>Data layer</span></div><div className={styles.systemPill}><ShieldCheck /><span>Secure APIs</span></div></div><div className={styles.aiHalo}><Bot /><b>AI layer</b><small>Assistance · alerts · review</small></div><div className={styles.alertSignal}><i /> AI assistance with human review</div></div>;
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
      const pinStart = "top 116px";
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
        const timeline = gsap.timeline({ scrollTrigger: { trigger: section, pin, start: pinStart, end: () => `+=${Math.max(820, Math.min(1280, section.offsetHeight - pin.offsetHeight))}`, scrub: motionTokens.scrub, invalidateOnRefresh: true, anticipatePin: 1 } });
        timeline.set([...copyStates, ...visualStates], { autoAlpha: 0, y: 20 });
        timeline.set(copyStates[0], { autoAlpha: 1, y: 0, filter: "blur(0px)" }).set(visualStates[0], { autoAlpha: 1, y: 0, scale: 1 });
        copyStates.forEach((copy, index) => {
          if (index === 0) return;
          const visual = visualStates[index];
          const start = (index - 1) * stepDuration + 0.45;
          timeline.to(copyStates[index - 1], { autoAlpha: 0, y: -16, duration: .2 }, start).to(visualStates[index - 1], { autoAlpha: 0, scale: .97, duration: .2 }, start);
          timeline.to(copy, { autoAlpha: 1, y: 0, duration: .32 }, start + .08).to(visual, { autoAlpha: 1, y: 0, scale: 1, duration: .32 }, start + .08);
        });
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
        const stepDuration = 1.25;
        const timeline = gsap.timeline({ scrollTrigger: { trigger: section, pin, start: pinStart, end: () => `+=${Math.max(1200, Math.min(1800, section.offsetHeight - pin.offsetHeight))}`, scrub: motionTokens.scrub, invalidateOnRefresh: true } });
        rows.forEach((row, index) => { const solution = row.querySelector<HTMLElement>("[data-it-solution]"); const progress = row.querySelector<HTMLElement>("[data-it-problem-progress]"); timeline.to(row, { autoAlpha: 1, duration: 0.22 }, index * stepDuration).to(solution, { y: 0, autoAlpha: 1, filter: "blur(0px)", duration: 0.52 }, index * stepDuration + 0.16).to(progress, { scaleX: 1, duration: 0.52 }, index * stepDuration + 0.18); });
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
        const timeline = gsap.timeline({ scrollTrigger: { trigger: section, pin, start: pinStart, end: () => `+=${Math.max(900, Math.min(1350, section.offsetHeight - pin.offsetHeight))}`, scrub: motionTokens.scrub, invalidateOnRefresh: true } });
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
        const timeline = gsap.timeline({ scrollTrigger: { trigger: section, pin, start: pinStart, end: () => `+=${Math.max(900, Math.min(1400, section.offsetHeight - pin.offsetHeight))}`, scrub: motionTokens.scrub, invalidateOnRefresh: true } });
        timeline.set(panels, { autoAlpha: 0, x: 28 }).set(panels[0], { autoAlpha: 1, x: 0 }); panels.forEach((panel, index) => { if (index > 0) timeline.to(panels[index - 1], { autoAlpha: 0, x: -18, duration: 0.24 }, index * 0.85).fromTo(panel, { autoAlpha: 0, x: 28 }, { autoAlpha: 1, x: 0, duration: 0.34 }, index * 0.85); timeline.to(cards[index], { color: "#0B3D91", borderColor: "#0E9F6E", y: -5, duration: 0.32 }, index * 0.85); });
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
        const timeline = gsap.timeline({ scrollTrigger: { trigger: section, pin, start: pinStart, end: () => `+=${Math.max(820, Math.min(1200, section.offsetHeight - pin.offsetHeight))}`, scrub: motionTokens.scrub, invalidateOnRefresh: true } });
        timeline.to(rail, { scaleY: 1, duration: 4.2 }, 0);
        items.forEach((item, index) => { timeline.to(item, { autoAlpha: 1, scale: 1, x: 0, duration: 0.45 }, index * 0.9).to(fills[index], { scaleY: 1, duration: 0.6 }, index * 0.9 + 0.12); });
      };

      setupHero();
      mm.add("(min-width: 1024px)", () => { setupStory(true); setupProblems(true); setupAIShowcase(true); setupIndustries(true); setupTimeline(true); });
      mm.add("(max-width: 1023px)", () => { setupStory(false); setupProblems(false); setupAIShowcase(false); setupIndustries(false); setupTimeline(false); });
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
              <h1><span data-it-hero-line>Software &amp; Website</span><span data-it-hero-line><em>Development</em></span><span data-it-hero-line>for Growing Businesses</span></h1>
              <p data-it-hero-support>We help businesses plan, build, and maintain websites, applications, and practical automation.</p>
              <div className={styles.heroActions} data-it-hero-actions><Link className={styles.primaryButton} href="/contact">Discuss Your Project <ArrowRight aria-hidden="true" /></Link><Link className={styles.secondaryButton} href="#ai-infrastructure">Explore IT Services <ArrowUpRight aria-hidden="true" /></Link></div>
              <div className={styles.heroProof} data-it-hero-proof><span>Clear scope</span><span>Documented handover</span><span>Practical support</span></div>
            </div>
            <div className={styles.heroStage} data-it-hero-stage>
              <div className={styles.heroArt} data-it-hero-art><EnterpriseDashboard /></div>
              <span className={styles.heroScroll}><ArrowDown aria-hidden="true" /><span>Scroll to see how we work</span></span>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.storySection} data-it-story>
        <div className="container-shell"><div className={styles.storyPin} data-it-story-pin><div className={styles.storyCopy} data-it-reveal><span className={styles.eyebrow}>A Practical Path From Disconnected Operations</span><h2>One Team. A Clearer Digital Path.</h2><div className={styles.storyCopyStates}>{storyStates.map((state) => { const Icon = state.icon; return <article className={styles.storyCopyState} data-it-story-copy-state key={state.number}><div className={styles.storyStateLabel}><span>{state.number} / 04</span><Icon aria-hidden="true" /></div><h3>{state.title}</h3><p>{state.text}</p><ul>{state.bullets.map((bullet) => <li key={bullet}><Check aria-hidden="true" />{bullet}</li>)}</ul></article>; })}</div><span className={styles.storyCounter}>01 <i /> 04</span></div><div className={styles.storyVisual}><div className={styles.storyVisualHeader}><span>Practical digital path</span><span>IT / 04 stages</span></div><div className={styles.storyVisualStates}>{storyStates.map((_, index) => <div className={styles.storyVisualState} data-it-story-visual-state key={index}><TransformationStage stage={index} /></div>)}</div><div className={styles.storyVisualFooter}><span>Disconnected operations</span><i /><span>Maintainable foundation</span></div></div></div></div>
      </section>

      <section id="problem-solution" className={styles.problemSection} data-it-problems><div className="container-shell"><div className={styles.problemPin} data-it-problem-pin><SectionIntro eyebrow="How Geevishman solves problems" title="From friction to forward motion." description="The right digital system does more than remove a bottleneck. It gives the next decision a stronger foundation." align="center" /><div className={styles.problemList}>{problemSolutions.map((item, index) => { const Icon = item.icon; return <article className={styles.problemRow} data-it-problem-row key={item.problem}><div className={styles.problemMeta}><span>0{index + 1}</span><div className={styles.problemLine}><i data-it-problem-progress /></div></div><div className={styles.problemContent}><div className={styles.problemSide}><Icon aria-hidden="true" /><span>Challenge</span><h3>{item.problem}</h3><small>Existing signal: {item.context}</small></div><ArrowRight className={styles.problemArrow} aria-hidden="true" /><div className={styles.solutionSide} data-it-solution><Icon aria-hidden="true" /><span>Geevishman solution</span><h3>{item.solution}</h3><p>{item.detail}</p></div></div></article>; })}</div></div></div></section>

      <section id="ai-infrastructure" className={styles.aiSection} data-it-stack-showcase><div className="container-shell"><div className={styles.aiPin} data-it-stack-pin><SectionIntro eyebrow="Technology foundation" title="The layers behind a maintainable digital system." description="Five connected areas bring hosting, data, automation, assistance, and interfaces into one practical plan." /><Link className={styles.sectionAction} href="/contact">Discuss Your Project <ArrowRight aria-hidden="true" /></Link><div className={styles.stackArchitecture}><div className={styles.stackFlow}><span data-it-stack-flow /></div><div className={styles.stackLayers}>{enterpriseLayers.map((layer) => { const Icon = layer.icon; return <article className={styles.stackLayer} data-it-stack-layer key={layer.level}><div className={styles.stackLayerMeta}><span>{layer.level}</span><Icon aria-hidden="true" /></div><div className={styles.stackLayerCopy}><h3>{layer.title}</h3><p>{layer.description}</p></div><ul>{layer.points.map((point) => <li key={point}><Check aria-hidden="true" />{point}</li>)}</ul></article>; })}</div><div className={styles.stackSignal}><Sparkles aria-hidden="true" /><span>A practical foundation</span><strong>Start with the next useful step.</strong></div></div></div></div></section>

      <section className={styles.whySection}><div className="container-shell"><SectionIntro eyebrow="Why choose our IT division" title="Technology expertise with business judgment." description="Strong engineering matters. So does knowing what not to build, when to simplify, and how to make the result useful." align="center" /><div className={styles.whyGrid}>{whyChooseIT.map((item) => { const Icon = item.icon; return <article className={styles.whyCard} data-it-reveal key={item.title}><IconBadge icon={Icon} /><h3>{item.title}</h3><p>{item.description}</p></article>; })}</div></div></section>

      <section id="clients" className={styles.industrySection} data-it-industries><div className="container-shell"><div className={styles.industryPin} data-it-industry-pin><SectionIntro eyebrow="Typical engagements" title="Where this work usually starts." description="We scope each engagement around a concrete requirement rather than an industry label." align="center" /><div className={styles.industryLayout}><div className={styles.industryCards}>{itEngagements.map((engagement, index) => { const Icon = engagement.icon; return <article className={styles.industryCard} data-it-industry-card key={engagement.title}><span>0{index + 1}</span><Icon aria-hidden="true" /><h3>{engagement.title}</h3></article>; })}</div><div className={styles.industryFeature}>{itEngagements.map((engagement) => { const Icon = engagement.icon; return <article className={styles.industryPanel} data-it-industry-panel key={engagement.title}><IconBadge icon={Icon} /><span>Typical engagement</span><h3>{engagement.title}</h3><p>{engagement.description}</p><div className={styles.panelRule} /></article>; })}</div></div></div></div></section>

      <section id="timeline" className={styles.timelineSection} data-it-timeline><div className="container-shell"><div className={styles.timelinePin} data-it-timeline-pin><SectionIntro eyebrow="How we work" title="A transparent rhythm from first signal to lasting scale." description="Five stages keep the work visible, focused, and ready to adapt as the business learns." align="center" /><div className={styles.timelineLayout}><div className={styles.timelineRail}><span data-it-timeline-rail /></div><div className={styles.timelineSteps}>{timelineSteps.map((step, index) => <article className={styles.timelineStep} data-it-timeline-step key={step.title}><div className={styles.timelineNumber}>0{index + 1}<i data-it-timeline-fill /></div><div><span>{step.short}</span><h3>{step.title}</h3><p>{step.text}</p></div></article>)}</div></div></div></div></section>

      <section id="faq" className={styles.faqSection}><div className="container-shell"><div className={styles.faqLayout}><div className={styles.faqIntro} data-it-reveal><span className={styles.eyebrow}>IT FAQ</span><h2>Good technology conversations start with good questions.</h2><p>We make the unknown visible early, so your team can make confident decisions about scope, risk, and next steps.</p><Link className={styles.secondaryButton} href="/contact">Talk to an expert <ArrowUpRight aria-hidden="true" /></Link></div><FAQScene items={itFaqs} /></div></div></section>

      <section className={styles.ctaSection} data-it-cta><div className={styles.ctaMesh} aria-hidden="true"><NeuralNetwork compact /></div><div className="container-shell"><div className={styles.ctaInner} data-it-reveal><span className={styles.eyebrow}><Sparkles aria-hidden="true" /> Practical technology support</span><h2>Ready to plan your next digital step?</h2><p>Share the requirement, the current system, or the problem you want to fix. Our IT team will help you scope a practical next step.</p><Link className={styles.primaryButton} href="/contact">Contact Us <ArrowRight aria-hidden="true" /></Link></div></div></section>
    </div>
  );
}
