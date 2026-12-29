"use client";
import { useRef } from "react";
import { gsap, MOTION_OK, ScrollTrigger, useAfterPaint } from "@/lib/gsap";

/** Two opposing rows of giant tech words. Speed and skew follow scroll velocity, then ease back to a slow drift. */
export default function TechMarquee({ words }: { words: string[] }) {
  const root = useRef<HTMLDivElement>(null);

  useAfterPaint(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const rows = gsap.utils.toArray<HTMLElement>(".mq-track", root.current);
      const tweens = rows.map((r, i) => gsap.fromTo(r, { xPercent: i ? -50 : 0 }, { xPercent: i ? 0 : -50, ease: "none", duration: 38, repeat: -1 }));
      if (matchMedia("(pointer: coarse)").matches) return () => tweens.forEach((t) => t.kill()); // no scroll-velocity effects on phones
      const st = ScrollTrigger.create({
        trigger: root.current, start: "top bottom", end: "bottom top",
        onUpdate: (self) => {
          const v = self.getVelocity();
          const boost = 1 + Math.min(Math.abs(v) / 260, 5);
          tweens.forEach((t) => gsap.to(t, { timeScale: boost, duration: 0.2, overwrite: true }));
          gsap.to(rows, { skewX: Math.max(-8, Math.min(8, -v / 300)), duration: 0.3, overwrite: "auto" });
          gsap.to(tweens, { timeScale: 1, duration: 1.2, delay: 0.25, overwrite: false });
        },
      });
      return () => { st.kill(); tweens.forEach((t) => t.kill()); };
    });
    return () => mm.revert();
  }, []);

  const row = (flip: boolean) => (
    <div className="flex overflow-hidden">
      <div className="mq-track flex shrink-0 gap-10 pr-10 will-change-transform">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center gap-10">
            {words.map((w) => (
              <span key={w + k} className="flex items-center gap-10">
                <span className={`display text-[clamp(2.6rem,7vw,6.5rem)] ${flip ? "outline-text" : "text-cream"}`}>{w}</span>
                <span aria-hidden className="text-accent text-[clamp(1.4rem,3vw,2.6rem)]">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div ref={root} aria-hidden className="select-none overflow-hidden py-6">
      {row(false)}
      {row(true)}
    </div>
  );
}
