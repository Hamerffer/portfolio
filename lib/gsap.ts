"use client";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useLayoutEffect } from "react";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };
export const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;
/** Runs `fn` only for users who have not asked for reduced motion. Reverts on cleanup. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
