"use client";
import { createElement, useRef, type ElementType } from "react";
import { gsap, MOTION_OK, useIsoLayoutEffect } from "@/lib/gsap";

interface Props {
  text: string;
  as?: ElementType;
  className?: string;
  /** "scroll" animates when entering view; "manual" exposes data-split-ready for a parent timeline */
  trigger?: "scroll" | "manual";
  by?: "word" | "char";
  stagger?: number;
  delay?: number;
}

/**
 * Masked line/word/char reveal. Text is real DOM text (sr-only copy for AT, visual pieces aria-hidden).
 * Elements are only hidden inside the no-preference media query, so reduced-motion users just see text.
 */
export default function SplitReveal({ text, as = "span", className, trigger = "scroll", by = "word", stagger = 0.06, delay = 0 }: Props) {
  const ref = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const root = ref.current;
    if (!root || trigger === "manual") return;
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const parts = root.querySelectorAll(".mask-in");
      gsap.fromTo(parts, { yPercent: 115, rotate: 3 }, {
        yPercent: 0, rotate: 0, duration: 1.1, ease: "expo.out", stagger, delay,
        scrollTrigger: { trigger: root, start: "top 88%", once: true },
      });
    });
    return () => mm.revert();
  }, [trigger, stagger, delay, text]);

  const pieces = by === "char" ? Array.from(text) : text.split(" ");
  return createElement(
    as,
    { ref, className },
    <span key="sr" className="sr-only">{text}</span>,
    ...pieces.map((p, i) => (
      <span key={i} aria-hidden className="mask" style={{ display: "inline-block", whiteSpace: "pre" }}>
        <span className="mask-in">{p}{by === "word" && i < pieces.length - 1 ? "\u00A0" : ""}</span>
      </span>
    )),
  );
}
