"use client";
import { useRef } from "react";
import { gsap, MOTION_OK, ScrollTrigger, useIsoLayoutEffect } from "@/lib/gsap";

/** Thin orange read-progress bar pinned to the top edge. Written straight to the DOM — no re-renders. */
export default function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);
  useIsoLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const st = ScrollTrigger.create({
        start: 0, end: "max",
        onUpdate: (self) => { if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`; },
      });
      return () => st.kill();
    });
    return () => mm.revert();
  }, []);
  return <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-[130] h-[3px] bg-transparent"><div ref={bar} className="h-full origin-left scale-x-0 bg-accent" /></div>;
}
