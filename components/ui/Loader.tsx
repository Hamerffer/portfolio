"use client";
import { useRef } from "react";
import { gsap, MOTION_OK, useIsoLayoutEffect } from "@/lib/gsap";
import { lockScroll } from "@/lib/lenis";
import { profile } from "@/data/portfolio";

/** Orange title card. SSR-rendered so there is no flash; a CSS failsafe hides it if JS never runs. */
export default function Loader() {
  const root = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useIsoLayoutEffect(() => {
    const el = root.current!;
    const done = () => {
      el.style.display = "none";
      lockScroll(false);
      document.documentElement.dataset.ready = "1";
      window.dispatchEvent(new Event("app:ready"));
    };
    document.documentElement.style.overflow = "hidden";
    el.classList.remove("loader-failsafe");
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.set(".ld-in", { yPercent: 110 });
      gsap.timeline({ onComplete: done })
        .to(".ld-in", { yPercent: 0, duration: 0.9, ease: "expo.out", stagger: 0.08 })
        .to(bar.current, { scaleX: 1, duration: 1.1, ease: "power2.inOut" }, 0.1)
        .to(".ld-in", { yPercent: -110, duration: 0.6, ease: "expo.in", stagger: 0.05 }, "+=0.1")
        .to(el, { yPercent: -100, duration: 0.9, ease: "expo.inOut" }, "-=0.35");
    });
    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.to(el, { opacity: 0, duration: 0.3, onComplete: done });
    });
    return () => mm.revert();
  }, []);

  const first = profile.nickname;
  return (
    <div ref={root} className="loader-failsafe fixed inset-0 z-[150] flex flex-col justify-between overflow-hidden bg-accent p-6 text-white sm:p-10" role="status" aria-label="Loading">
      <p className="label !text-white/80">{profile.role} · Portfolio 2026</p>
      <div>
        <span className="block overflow-hidden"><span className="ld-in display block text-[34vw] leading-[.85]">{first}</span></span>
        <span className="mt-6 block h-1 w-full bg-white/30"><span ref={bar} className="block h-full origin-left scale-x-0 bg-white" /></span>
      </div>
      <p className="label !text-white/80">{profile.location}</p>
    </div>
  );
}
