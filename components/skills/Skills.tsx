"use client";
import { useRef, useState } from "react";
import { profile, skillGroups } from "@/data/portfolio";
import { gsap, MOTION_OK, useIsoLayoutEffect } from "@/lib/gsap";
import SplitReveal from "@/components/animations/SplitReveal";
import SectionLabel from "@/components/ui/SectionLabel";
import Chip from "@/components/ui/Chip";

// Hub anchors (% of container). Skills sit on an ellipse around each hub; the ellipse is wider than tall to match a 16:9 box.
const HUBS = [{ x: 23, y: 26 }, { x: 77, y: 26 }, { x: 23, y: 76 }, { x: 77, y: 76 }];
const RX = 14, RY = 17;
// each hub fans its skills over a 220° arc facing away from the centre, leaving the centre-facing gap for the connector line
const OUT = [-135, -45, 135, 45];
function place(hub: { x: number; y: number }, i: number, n: number, gi: number) {
  const span = 220, a = (OUT[gi] - span / 2 + (span * i) / Math.max(n - 1, 1)) * (Math.PI / 180);
  return { x: hub.x + RX * Math.cos(a), y: hub.y + RY * Math.sin(a) };
}

export default function Skills() {
  const root = useRef<HTMLElement>(null);
  const far = useRef<HTMLDivElement>(null);
  const near = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<{ g: string; skill?: string } | null>(null);

  useIsoLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(`${MOTION_OK} and (min-width: 768px)`, () => {
      const q = gsap.utils.selector(root);
      const tl = gsap.timeline({ scrollTrigger: { trigger: q(".constellation")[0], start: "top 75%", once: true }, defaults: { ease: "expo.out" } });
      tl.from(q(".sk-line"), { strokeDashoffset: 1, duration: 1.8, stagger: 0.03 }, 0)
        .from(q(".sk-hub"), { scale: 0, opacity: 0, duration: 1.2, stagger: 0.12 }, 0.1)
        .from(q(".sk-node"), { scale: 0.4, opacity: 0, duration: 1, stagger: 0.04 }, 0.35);

      // pointer parallax: two layers drift in opposite directions
      const nx = gsap.quickTo(near.current, "x", { duration: 1.2, ease: "power3" }), ny = gsap.quickTo(near.current, "y", { duration: 1.2, ease: "power3" });
      const fx = gsap.quickTo(far.current, "x", { duration: 1.6, ease: "power3" }), fy = gsap.quickTo(far.current, "y", { duration: 1.6, ease: "power3" });
      const c = q(".constellation")[0] as HTMLElement;
      const move = (e: PointerEvent) => {
        const r = c.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
        nx(px * 14); ny(py * 14); fx(-px * 30); fy(-py * 30);
      };
      c.addEventListener("pointermove", move, { passive: true });
      return () => c.removeEventListener("pointermove", move);
    });
    return () => mm.revert();
  }, []);

  const dim = (g: string) => (hover && hover.g !== g ? "opacity-25" : "opacity-100");
  const readout = hover?.skill ?? (hover ? skillGroups.find((x) => x.id === hover.g)?.label : null);

  return (
    <section ref={root} id="skills" className="section" aria-labelledby="skills-h">
      <div className="wrap">
        <SectionLabel index="03">Skills</SectionLabel>
        <h2 id="skills-h" className="display mt-10 text-[clamp(2.8rem,9vw,9.5rem)] max-md:text-[12vw]">
          <SplitReveal text="Tech" className="block" />
          <SplitReveal text="universe" className="serif-it grad-text block !text-[1.1em] leading-[.9]" />
        </h2>

        {/* ---------- desktop constellation ---------- */}
        <div aria-hidden className="constellation relative mx-auto mt-16 hidden aspect-[16/9] max-h-[760px] w-full md:block" onPointerLeave={() => setHover(null)}>
          <div ref={far} aria-hidden className="pointer-events-none absolute inset-0">
            <svg className="h-full w-full" fill="none">
              {[26, 38, 50].map((r, i) => <ellipse key={r} cx="50%" cy="50%" rx={`${r}%`} ry={`${r * 0.9}%`} stroke="white" strokeOpacity={0.07 - i * 0.015} strokeDasharray="2 8" />)}
            </svg>
            <div className="absolute left-1/2 top-1/2 h-[55%] w-[40%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,106,0,.22),transparent)]" />
          </div>

          <div ref={near} className="absolute inset-0">
            <svg aria-hidden className="absolute inset-0 h-full w-full" fill="none">
              {skillGroups.map((g, gi) => {
                const hub = HUBS[gi], on = !hover || hover.g === g.id;
                return (
                  <g key={g.id} className="transition-opacity duration-500" opacity={on ? 1 : 0.15}>
                    <line x1="50%" y1="50%" x2={`${hub.x}%`} y2={`${hub.y}%`} stroke="url(#sk-grad)" strokeOpacity=".7" strokeWidth="1" strokeDasharray="4 8" style={{ animation: "dash 1.6s linear infinite" }} />
                    {g.skills.map((s, i) => {
                      const p = place(hub, i, g.skills.length, gi);
                      return <line key={s} className="sk-line" pathLength={1} strokeDasharray={1} x1={`${hub.x}%`} y1={`${hub.y}%`} x2={`${p.x}%`} y2={`${p.y}%`} stroke="white" strokeOpacity={hover?.skill === s ? 0.8 : 0.16} />;
                    })}
                  </g>
                );
              })}
              <defs><linearGradient id="sk-grad" x1="0" x2="1"><stop offset="0" stopColor="#ff6a00" /><stop offset="1" stopColor="#ffc400" /></linearGradient></defs>
            </svg>

            {/* center readout */}
            <div className="absolute left-1/2 top-1/2 grid h-28 w-28 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/40 bg-white/10 text-center shadow-[0_0_80px_rgba(255,106,0,.55)] backdrop-blur" aria-live="polite">
              <span className="display px-2 text-[0.95rem] leading-tight tracking-tight">{readout ?? profile.initials}</span>
            </div>

            {skillGroups.map((g, gi) => {
              const hub = HUBS[gi];
              return (
                <div key={g.id} className={`transition-opacity duration-500 ${dim(g.id)}`}>
                  <div className="sk-hub absolute -translate-x-1/2 -translate-y-1/2 chamfer chamfer-sm glass px-5 py-3 text-center backdrop-blur transition-colors hover:border-white/60 focus-visible:border-white/60"
                    style={{ left: `${hub.x}%`, top: `${hub.y}%` }} data-cursor=""
                    onPointerEnter={() => setHover({ g: g.id })}>
                    <span className="label !text-fg">{g.label}</span>
                  </div>
                  {g.skills.map((s, i) => {
                    const p = place(hub, i, g.skills.length, gi);
                    return (
                      <div key={s} className="sk-node absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${p.x}%`, top: `${p.y}%` }}>
                        <div data-cursor=""
                          onPointerEnter={() => setHover({ g: g.id, skill: s })}
                          className={`chamfer chamfer-sm whitespace-nowrap border px-4 py-2 text-[0.8rem] font-medium tracking-tight backdrop-blur transition-all duration-300 hover:scale-110 hover:border-white/70 hover:bg-white hover:text-ink  ${hover?.skill === s ? "border-white bg-white text-ink" : "border-white/30 bg-white/10 text-fg"}`}
                          style={{ animation: `bob ${5 + ((gi * 5 + i) % 4)}s ease-in-out ${-(gi * 5 + i) * 0.7}s infinite` }}>
                          {s}
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>

        {/* mobile: plain readable lists; on desktop the same list is screen-reader-only (the constellation is decorative) */}
        <div className="mt-10 divide-y divide-white/10 border-y border-white/10 md:sr-only">
          {skillGroups.map((g, i) => (
            <div key={g.id} className="py-7">
              <p className="label mb-4 flex items-center gap-3"><span className="text-accent">0{i + 1}</span>{g.label}</p>
              <ul className="flex flex-wrap gap-2">{g.skills.map((s) => <Chip key={s}>{s}</Chip>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
