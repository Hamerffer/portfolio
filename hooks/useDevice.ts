"use client";
import { useEffect, useState } from "react";

export interface Device { ready: boolean; mobile: boolean; low: boolean; reduced: boolean; fine: boolean; webgl: boolean }

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch { return false; }
}

/** One-shot capability probe (client only). `low` = small screen or weak hardware → cheaper 3D. */
export function useDevice(): Device {
  const [d, setD] = useState<Device>({ ready: false, mobile: false, low: false, reduced: false, fine: true, webgl: true });
  useEffect(() => {
    const mobile = matchMedia("(max-width: 767px)").matches || matchMedia("(pointer: coarse)").matches;
    const nav = navigator as Navigator & { deviceMemory?: number };
    const weak = (nav.deviceMemory ?? 8) <= 4 || (navigator.hardwareConcurrency ?? 8) <= 4;
    setD({
      ready: true,
      mobile,
      low: mobile || weak,
      reduced: matchMedia("(prefers-reduced-motion: reduce)").matches,
      fine: matchMedia("(hover: hover) and (pointer: fine)").matches,
      webgl: hasWebGL(),
    });
  }, []);
  return d;
}
