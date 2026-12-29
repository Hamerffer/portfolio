"use client";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useLayoutEffect } from "react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  // phones fire resize whenever the URL bar collapses; refreshing every trigger each time causes visible jank
  ScrollTrigger.config({ ignoreMobileResize: true });
}

export { gsap, ScrollTrigger };
/** Runs before paint — only for above-the-fold elements that must not flash (hero, loader). */
export const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;
/** Runs after first paint — below-the-fold scroll animations; keeps hydration and first paint fast. */
export const useAfterPaint = useEffect;
/** Runs `fn` only for users who have not asked for reduced motion. Reverts on cleanup. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
