"use client";
import { useRef } from "react";
import { gsap, MOTION_OK, useIsoLayoutEffect } from "@/lib/gsap";

export default function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const el = useRef<HTMLSpanElement>(null);
  useIsoLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const o = { v: 0 };
      el.current!.textContent = "0" + suffix;
      gsap.to(o, {
        v: value, duration: 2, ease: "power3.out",
        onUpdate: () => { el.current!.textContent = Math.round(o.v) + suffix; },
        scrollTrigger: { trigger: el.current, start: "top 90%", once: true },
      });
    });
    return () => { mm.revert(); if (el.current) el.current.textContent = value + suffix; };
  }, [value, suffix]);
  return <span ref={el}>{value}{suffix}</span>;
}
