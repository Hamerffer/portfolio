"use client";
import { useEffect, useRef } from "react";

/** Normalised pointer (-1..1) in a ref — read inside useFrame, never triggers renders. */
export function usePointer(enabled: boolean) {
  const p = useRef({ x: 0, y: 0 });
  useEffect(() => {
    if (!enabled) return;
    const move = (e: PointerEvent) => {
      p.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      p.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [enabled]);
  return p;
}
