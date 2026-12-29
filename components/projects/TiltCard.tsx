"use client";
import { useRef, type ReactNode } from "react";
import { gsap } from "@/lib/gsap";

/** Subtle 3D tilt + moving glare. quickTo keeps it allocation-free; skipped on touch / reduced motion. */
export default function TiltCard({ children, className = "relative", max = 6 }: { children: ReactNode; className?: string; max?: number }) {
  const el = useRef<HTMLDivElement>(null);
  const glare = useRef<HTMLDivElement>(null);
  const q = useRef<{ rx: gsap.QuickToFunc; ry: gsap.QuickToFunc } | null>(null);
  const ok = () => matchMedia("(hover: hover) and (pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches;

  const move = (e: React.PointerEvent) => {
    if (!ok() || !el.current) return;
    if (!q.current) {
      gsap.set(el.current, { transformPerspective: 1000, transformOrigin: "center" });
      const o = { duration: 0.7, ease: "power3.out" };
      q.current = { rx: gsap.quickTo(el.current, "rotationX", o), ry: gsap.quickTo(el.current, "rotationY", o) };
    }
    const r = el.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    q.current.ry((px - 0.5) * 2 * max);
    q.current.rx(-(py - 0.5) * 2 * max);
    glare.current?.style.setProperty("--gx", `${px * 100}%`);
    glare.current?.style.setProperty("--gy", `${py * 100}%`);
  };
  const leave = () => { q.current?.rx(0); q.current?.ry(0); };

  return (
    <div ref={el} onPointerMove={move} onPointerLeave={leave} className={`will-change-transform ${className}`}>
      {children}
      <div ref={glare} aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 mix-blend-soft-light transition-opacity duration-500 group-hover/tilt:opacity-100" style={{ background: "radial-gradient(500px circle at var(--gx,50%) var(--gy,50%), rgba(255,255,255,.35), transparent 60%)" }} />
    </div>
  );
}
