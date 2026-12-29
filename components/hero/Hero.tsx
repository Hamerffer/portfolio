"use client";
import { useRef } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { profile, hero } from "@/data/portfolio";
import { gsap, MOTION_OK, useIsoLayoutEffect } from "@/lib/gsap";
import { scrollToId } from "@/lib/lenis";
import SplitReveal from "@/components/animations/SplitReveal";
import LocalTime from "./LocalTime";

/** Editorial hero: framed orange canvas, poster-size first name behind an illustrated portrait, cream résumé panel. */
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const portrait = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const q = gsap.utils.selector(root);
      gsap.set(q("[data-in]"), { opacity: 0, y: 24 });
      gsap.set(q(".hero-h .mask-in"), { yPercent: 105 });
      gsap.set(portrait.current, { opacity: 0, y: 60 });
      gsap.set(q("[data-panel]"), { opacity: 0, x: 40 });

      const tl = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });
      tl.to(q(".hero-h .mask-in"), { yPercent: 0, duration: 1.4, stagger: 0.07 }, 0)
        .to(portrait.current, { opacity: 1, y: 0, duration: 1.6 }, 0.2)
        .to(q("[data-panel]"), { opacity: 1, x: 0, duration: 1.2, stagger: 0.08 }, 0.4)
        .to(q("[data-in]"), { opacity: 1, y: 0, duration: 1, stagger: 0.08 }, 0.6);

      const start = () => tl.play();
      if (document.documentElement.dataset.ready) start();
      else window.addEventListener("app:ready", start, { once: true });

      // soft pointer parallax on the portrait (desktop only)
      let off: (() => void) | undefined;
      if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
        const x = gsap.quickTo(portrait.current, "x", { duration: 1.2, ease: "power3" });
        const move = (e: PointerEvent) => x((e.clientX / innerWidth - 0.5) * -22);
        window.addEventListener("pointermove", move, { passive: true });
        off = () => window.removeEventListener("pointermove", move);
      }
      return () => { window.removeEventListener("app:ready", start); off?.(); tl.kill(); };
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} id="home" aria-label="Introduction" className="bg-accent p-1.5 sm:p-3 lg:p-5">
      <div className="relative isolate overflow-hidden rounded-[1.5rem] border-[6px] border-cream bg-accent sm:rounded-[2rem] sm:border-[10px] lg:h-[calc(100svh-2.5rem)] lg:min-h-[660px]">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_28%_100%,rgba(255,200,140,.6),transparent_70%)]" />

        <div className="grid h-full lg:grid-cols-[1fr_minmax(340px,30%)]">
          {/* ---------- left: poster ---------- */}
          <div className="relative flex min-h-[600px] flex-col justify-between p-3 pt-6 sm:p-8 lg:min-h-0">

            <p aria-hidden className="absolute left-5 top-[4.6rem] z-0 font-mono text-xs text-white/70 sm:left-8 lg:top-[5.2rem]">&lt;h1&gt;</p>
            <h1 className="hero-h display pointer-events-none absolute left-3 top-[5.6rem] z-0 select-none text-[43vw] leading-[.8] text-white sm:left-6 sm:text-[36vw] lg:left-5 lg:top-[6.4rem] lg:text-[23vw]">
              <SplitReveal text={profile.nickname.toUpperCase()} by="char" trigger="manual" as="span" className="block" />
              <span className="sr-only"> — {profile.name}, {profile.role}</span>
            </h1>

            <div ref={portrait} className="pointer-events-none relative z-10 mx-auto mt-[9rem] aspect-[900/1100] h-[340px] sm:h-[420px] lg:absolute lg:bottom-0 lg:left-[61%] lg:mt-0 lg:h-[90%] lg:-translate-x-1/2">
              {/* touch devices get the static raster: an always-animating SVG repaints every frame and janks on phones */}
              <Image src={profile.heroImageStatic} alt={profile.heroAlt} fill priority sizes="80vw" className="object-contain object-bottom lg:hidden" />
              <Image src={profile.heroImage} alt="" aria-hidden fill sizes="40vw" loading="lazy" unoptimized className="hidden object-contain object-bottom lg:block" />
            </div>

            <div className="relative z-20 mt-auto max-w-sm max-lg:mt-6">
              <p data-in className="mb-4 flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-white"><span aria-hidden className="h-px w-8 bg-white" />{hero.tag}</p>
              <div data-in className="flex flex-wrap items-center gap-x-6 gap-y-3">
                <a href="#projects" onClick={(e) => { e.preventDefault(); scrollToId("projects"); }} data-cursor=""
                  className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-white py-1.5 pl-6 pr-1.5 text-[0.95rem] font-semibold text-ink shadow-[0_10px_30px_-10px_rgba(0,0,0,.45)] transition-transform duration-300 hover:-translate-y-0.5 active:scale-[.97]">
                  View my work <span className="grid h-9 w-9 place-items-center rounded-full bg-accent text-white transition-transform duration-300 group-hover:translate-x-0.5"><ArrowRight size={18} aria-hidden /></span>
                </a>
                <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToId("contact"); }} data-cursor="" className="inline-flex min-h-11 items-center text-[0.95rem] font-semibold text-white underline decoration-2 underline-offset-[6px] transition-opacity hover:opacity-80">Get in touch</a>
              </div>
              <p data-in className="mt-6 flex max-w-[16rem] items-start gap-2 text-xs leading-snug text-white/90"><span aria-hidden className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-white" />{hero.proof}</p>
            </div>
          </div>

          {/* ---------- right: intro + résumé ---------- */}
          <aside className="m-2 mt-0 flex flex-col rounded-[1.3rem] bg-cream p-5 text-ink sm:m-3 sm:p-6 lg:m-4 lg:ml-0 lg:rounded-[1.5rem] lg:p-7 lg:pt-24">
            <p data-panel className="text-[clamp(1.5rem,2.3vw,2.1rem)] font-semibold leading-[1.08] tracking-tight">
              Hi, I&apos;m <span className="text-accent">{profile.nickname}</span>. {hero.intro[0]} <span className="text-accent">{hero.intro[1]}</span> {hero.intro[2]}
            </p>
            <ul data-panel className="mt-6 space-y-2 font-mono text-xs uppercase tracking-[0.1em] text-ink/70">
              {hero.points.map((p) => <li key={p} className="flex gap-2"><span aria-hidden className="text-accent">—</span>{p}</li>)}
            </ul>

            <div className="mt-auto pt-8">
              <p data-panel className="mb-2 font-mono text-xs uppercase tracking-[0.14em] text-ink/55">Résumé</p>
              <div data-panel className="rounded-2xl bg-[#efe4d6] p-4">
                <p className="text-base font-semibold">{profile.name}</p>
                <p className="mt-0.5 text-[0.78rem] text-ink/60">{profile.role} · {hero.employer}</p>
                <a href={profile.resume} target="_blank" rel="noopener noreferrer" data-cursor="" className="group mt-4 flex min-h-12 items-center justify-between rounded-full bg-ink py-1.5 pl-5 pr-1.5 text-[0.9rem] font-semibold text-cream transition-colors hover:bg-black">
                  Download CV <span className="grid h-9 w-9 place-items-center rounded-full bg-accent text-white transition-transform duration-300 group-hover:rotate-45"><ArrowUpRight size={18} aria-hidden /></span>
                </a>
              </div>
              <p data-panel className="mt-3 font-mono text-xs uppercase tracking-[0.12em] text-ink/55">View PDF · 2 pages</p>
              <p data-panel className="mt-4 flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.1em]">
                <span aria-hidden className="h-2 w-2 rounded-full bg-accent [animation:pulse-dot_2s_infinite]" />{hero.available}
              </p>
              <div data-panel className="mt-1"><LocalTime className="font-mono text-xs uppercase tracking-[0.1em] text-ink/55" /></div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
