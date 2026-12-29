"use client";
import { useRef } from "react";
import { gsap, MOTION_OK, useAfterPaint } from "@/lib/gsap";

export default function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const el = useRef<HTMLSpanElement>(null);
  useAfterPaint(() => {
    const node = el.current;
    if (!node) return;
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const o = { v: 0 };
      node.textContent = "0" + suffix;
      const t = gsap.to(o, {
        v: value, duration: 2, ease: "power3.out",
        // the node can be gone (unmount / hot reload) while a tween is still queued — never touch it blindly
        onUpdate: () => { if (node.isConnected) node.textContent = Math.round(o.v) + suffix; },
        scrollTrigger: { trigger: node, start: "top 90%", once: true },
      });
      return () => { t.scrollTrigger?.kill(); t.kill(); };
    });
    return () => { mm.revert(); if (node.isConnected) node.textContent = value + suffix; };
  }, [value, suffix]);
  return <span ref={el}>{value}{suffix}</span>;
}
