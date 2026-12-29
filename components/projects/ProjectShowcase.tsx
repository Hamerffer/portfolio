"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Code } from "lucide-react";
import { projects, type Project } from "@/data/portfolio";
import { gsap, MOTION_OK, ScrollTrigger, useAfterPaint } from "@/lib/gsap";
import { getLenis } from "@/lib/lenis";
import Chip from "@/components/ui/Chip";
import TiltCard from "./TiltCard";

const N = projects.length;
const ACCENTS = ["#ff6a00", "#ff3b2e", "#ffb000", "#ff8a3d"];
const pad = (i: number) => String(i + 1).padStart(2, "0");

/**
 * Desktop showcase: a sticky stage while the page scrolls naturally (no scroll hijack).
 * Scroll progress picks the active project; the stage wipes between visuals, the counter rolls,
 * titles shift, details re-stagger and a rail fills. Mobile uses the stacked list instead.
 */
export default function ProjectShowcase({ onOpen }: { onOpen: (p: Project) => void }) {
  const outer = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);
  const idxRef = useRef(0);
  const prev = useRef(0);

  // scroll → active index + continuous values (segment fills, per-segment parallax) written straight to the DOM
  useAfterPaint(() => {
    const mm = gsap.matchMedia();
    mm.add("all", () => {
      const segs = gsap.utils.toArray<HTMLElement>(".seg-fill", outer.current);
      const coarse = matchMedia("(pointer: coarse)").matches; // phones: skip the per-frame parallax variable
      const st = ScrollTrigger.create({
        trigger: outer.current, start: "top top", end: "bottom bottom",
        onUpdate: (self) => {
          const f = Math.min(self.progress * N, N - 0.0001);
          const i = Math.max(0, Math.min(N - 1, Math.floor(f)));
          if (i !== idxRef.current) { idxRef.current = i; setIdx(i); }
          segs.forEach((s, k) => { s.style.transform = `scaleX(${Math.max(0, Math.min(1, f - k))})`; });
          if (!coarse) stage.current?.style.setProperty("--p", String(f - i));
        },
      });
      return () => st.kill();
    });
    return () => mm.revert();
  }, []);

  // transitions when the active project changes
  useEffect(() => {
    const layers = gsap.utils.toArray<HTMLElement>(".stage-layer", stage.current);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const from = prev.current;
    prev.current = idx;
    gsap.killTweensOf(layers);
    if (reduce || from === idx) {
      layers.forEach((l, i) => gsap.set(l, { opacity: i === idx ? 1 : 0, clipPath: "none", zIndex: i === idx ? 2 : 1 }));
      gsap.set(counter.current, { yPercent: (-idx * 100) / N });
      return;
    }
    const next = layers[idx], old = layers[from], dirDown = idx > from;
    if (!next || !old) { layers.forEach((l, i) => gsap.set(l, { opacity: i === Math.min(idx, N - 1) ? 1 : 0, clipPath: "none" })); return; }
    if (matchMedia("(pointer: coarse)").matches) {
      // compositor-only crossfade: opacity + transform, no clip-path repaint of a full-bleed image
      gsap.set(old, { zIndex: 1, opacity: 1, clipPath: "none" });
      gsap.set(next, { zIndex: 2, opacity: 0, clipPath: "none" });
      gsap.to(next, { opacity: 1, duration: 0.5, ease: "power2.out", onComplete: () => { gsap.set(old, { opacity: 0 }); } });
      gsap.fromTo(next.querySelector(".stage-img"), { scale: 1.08 }, { scale: 1, duration: 0.9, ease: "power2.out" });
      gsap.to(counter.current, { yPercent: (-idx * 100) / N, duration: 0.6, ease: "power3.inOut" });
      gsap.fromTo(".det-in", { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "power3.out", stagger: 0.05, delay: 0.1 });
      return;
    }
    gsap.set(old, { zIndex: 1, opacity: 1 });
    gsap.set(next, { zIndex: 2, opacity: 1 });
    gsap.fromTo(next, { clipPath: dirDown ? "inset(100% 0% 0% 0%)" : "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, ease: "expo.inOut", onComplete: () => { gsap.set(old, { opacity: 0 }); } });
    gsap.fromTo(next.querySelector(".stage-img"), { scale: 1.35 }, { scale: 1, duration: 1.6, ease: "expo.out" });
    gsap.fromTo(old.querySelector(".stage-img"), { scale: 1 }, { scale: 1.12, duration: 1.1, ease: "power2.in" });
    gsap.to(counter.current, { yPercent: (-idx * 100) / N, duration: 0.9, ease: "expo.inOut" });
    gsap.fromTo(".det-in", { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: "expo.out", stagger: 0.07, delay: 0.25 });
  }, [idx]);

  const go = (i: number) => {
    const el = outer.current;
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY + ((i + 0.04) / N) * (el.offsetHeight - window.innerHeight);
    const l = getLenis();
    if (l) l.scrollTo(y, { duration: 1.4 }); else window.scrollTo({ top: y, behavior: "smooth" });
  };

  const p = projects[Math.min(idx, N - 1)]; // idx can be stale for a frame (resize / hot reload); never index past the end
  return (
    <div ref={outer} className="relative" style={{ height: `${N * 90 + 100}svh` }}>
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center gap-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-[4.5rem] lg:grid lg:grid-cols-12 lg:items-center lg:gap-10 lg:py-24">
        {/* ---------- left: counter, titles, details ---------- */}
        <div className="order-2 flex flex-col gap-3 lg:order-1 lg:col-span-5 lg:gap-7">
          <div className="flex items-end gap-4">
            <div aria-hidden className="display h-[1em] overflow-hidden text-[2.6rem] leading-none text-accent lg:text-[5.5rem]"><div ref={counter} className="will-change-transform">{projects.map((_, i) => <span key={i} className="block h-[1em] leading-none">{pad(i)}</span>)}</div></div>
            <span aria-hidden className="label pb-1.5 lg:pb-3">/ {pad(N - 1)}</span>
            <span className="ml-auto flex gap-1.5 lg:hidden">{projects.map((q, i) => <button key={q.id} type="button" onClick={() => go(i)} aria-label={`Show ${q.title}`} aria-current={i === idx ? "true" : undefined} className={`grid h-11 w-11 place-items-center rounded-full font-mono text-[0.7rem] font-semibold transition-colors ${i === idx ? "bg-accent text-ink" : "bg-white/10 text-mute"}`}>{pad(i)}</button>)}</span>
          </div>

          <ul className="hidden flex-col gap-1.5 lg:flex" aria-label="Projects">
            {projects.map((q, i) => (
              <li key={q.id}>
                <button type="button" onClick={() => go(i)} aria-current={i === idx ? "true" : undefined} data-cursor=""
                  className={`group flex w-full items-center gap-4 text-left transition-all duration-500 ${i === idx ? "translate-x-4" : "opacity-60 hover:translate-x-2 hover:opacity-100"}`}>
                  <span aria-hidden className={`h-0.5 shrink-0 bg-accent transition-all duration-500 ${i === idx ? "w-12" : "w-0 group-hover:w-6"}`} />
                  <span className={`display text-[clamp(2.4rem,4.4vw,4.6rem)] transition-colors duration-500 ${i === idx ? "text-cream" : "outline-text"}`}>{q.title}</span>
                </button>
              </li>
            ))}
          </ul>

          <div key={p.id} aria-live="polite" className="max-w-md">
            <p className="det-in label mb-3 flex items-center gap-3"><span className="text-accent">{p.year}</span><span aria-hidden className="h-px w-8 bg-white/25" />{p.category}</p>
            <h3 className="det-in display text-[clamp(2.4rem,12vw,3.6rem)] lg:sr-only">{p.title}</h3>
            <p className="det-in line-clamp-3 text-[0.95rem] leading-relaxed text-fg/75 lg:line-clamp-none lg:text-[0.98rem]">{p.description}</p>
            <ul className="det-in mt-3 flex flex-wrap gap-2 lg:mt-5" aria-label="Technology stack">{p.stack.map((s, k) => <Chip key={s} className={k > 2 ? "max-lg:hidden" : ""}>{s}</Chip>)}</ul>
            <div className="det-in mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 lg:mt-6">
              <button type="button" onClick={() => onOpen(p)} data-cursor="" className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-accent py-1.5 pl-6 pr-1.5 text-[0.9rem] font-semibold text-ink transition-transform hover:-translate-y-0.5 active:scale-[.97]">
                Case details <span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-cream transition-transform duration-300 group-hover:rotate-45"><ArrowUpRight size={18} aria-hidden /></span>
              </button>
              {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" data-cursor="" className="inline-flex min-h-11 items-center gap-2 text-[0.8rem] font-semibold uppercase tracking-[0.14em] text-mute transition-colors hover:text-cream">Live <ArrowUpRight size={15} aria-hidden /></a>}
              {p.sourceUrl && <a href={p.sourceUrl} target="_blank" rel="noopener noreferrer" data-cursor="" className="inline-flex min-h-11 items-center gap-2 text-[0.8rem] font-semibold uppercase tracking-[0.14em] text-mute transition-colors hover:text-cream"><Code size={15} aria-hidden /> Source</a>}
            </div>
          </div>
        </div>

        {/* ---------- right: stage ---------- */}
        <div className="order-1 lg:order-2 lg:col-span-7">
          <TiltCard className="relative aspect-[16/11] w-full" max={4}>
            <div ref={stage} data-cursor="View" onClick={() => onOpen(p)} className="group/stage relative h-full w-full cursor-pointer overflow-hidden rounded-[1.75rem] bg-panel ring-1 ring-white/10"
              style={{ ["--p" as string]: 0 }}>
              {projects.map((q, i) => (
                <div key={q.id} aria-hidden={i !== idx} className={`stage-layer absolute inset-0 ${i === 0 ? "opacity-100" : "opacity-0"}`}>
                  <div className="stage-img absolute inset-0">
                    <div className="absolute inset-[-4%]" style={{ transform: "translateY(calc((var(--p) - .5) * -26px))", willChange: "transform" }}>
                      <Image src={q.image} alt={i === idx ? q.imageAlt : ""} fill sizes="(min-width:1024px) 55vw, 100vw" className="object-cover" priority={i === 0} />
                    </div>
                  </div>
                  <div aria-hidden className="absolute inset-0 mix-blend-soft-light max-lg:hidden" style={{ background: `radial-gradient(70% 70% at 78% 18%, ${ACCENTS[i]}99, transparent 65%)` }} />
                </div>
              ))}
              {/* HUD */}
              <div aria-hidden className="pointer-events-none absolute inset-0 z-10">
                <span className="label absolute left-5 top-5 rounded-full bg-ink/80 px-3 py-1.5 !text-cream">{pad(idx)} / {p.year}</span>
                <span className="label absolute right-5 top-5 hidden rounded-full sm:block bg-ink/80 px-3 py-1.5 !text-cream">{p.role}</span>
                <span className="absolute bottom-4 right-4 grid h-11 w-11 place-items-center lg:bottom-5 lg:right-5 lg:h-14 lg:w-14 rounded-full bg-accent text-ink transition-transform duration-500 group-hover/stage:scale-110 group-hover/stage:rotate-45"><ArrowUpRight size={22} /></span>
                <div className="absolute inset-x-4 bottom-4 mr-16 flex gap-2 lg:inset-x-5 lg:bottom-5 lg:mr-20">
                  {projects.map((_, k) => <span key={k} className="h-1 flex-1 overflow-hidden rounded-full bg-white/25"><span className="seg-fill block h-full origin-left scale-x-0 bg-white" /></span>)}
                </div>
              </div>
            </div>
          </TiltCard>
        </div>
      </div>
    </div>
  );
}
