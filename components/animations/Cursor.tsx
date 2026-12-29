"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

/**
 * Desktop-only follower. Elements opt in with data-cursor="label" ("" = just grow).
 * All updates go straight to the DOM through gsap.quickTo — zero React re-renders.
 */
export default function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ring.current!, text = label.current!;
    gsap.set(el, { xPercent: -50, yPercent: -50, opacity: 0 });
    const x = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3" });
    const y = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3" });
    const move = (e: PointerEvent) => { x(e.clientX); y(e.clientY); gsap.to(el, { opacity: 1, duration: 0.3, overwrite: "auto" }); };
    const over = (e: PointerEvent) => {
      const t = (e.target as HTMLElement).closest<HTMLElement>("[data-cursor]");
      const active = !!t;
      text.textContent = t?.dataset.cursor ?? "";
      gsap.to(el, { scale: active ? (t!.dataset.cursor ? 3.4 : 2.2) : 1, backgroundColor: active ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0)", duration: 0.4, ease: "power3.out", overwrite: "auto" });
    };
    const leave = () => gsap.to(el, { opacity: 0, duration: 0.3 });
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div ref={ring} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[200] hidden h-6 w-6 items-center justify-center rounded-full border border-white/50 mix-blend-difference [@media(hover:hover)_and_(pointer:fine)]:flex">
      <span ref={label} className="select-none text-[3px] font-medium uppercase tracking-widest text-white" />
    </div>
  );
}
