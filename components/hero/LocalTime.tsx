"use client";
import { useEffect, useState } from "react";
import { profile } from "@/data/portfolio";

export default function LocalTime({ className = "label text-right !text-fg/80" }: { className?: string }) {
  const [t, setT] = useState("--:--:--");
  const [zone, setZone] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: profile.timezone, hour12: false, hour: "2-digit", minute: "2-digit", second: "2-digit" });
    const zoneFmt = new Intl.DateTimeFormat("en-US", { timeZone: profile.timezone, timeZoneName: "short" });
    const tick = () => {
      setT(fmt.format(new Date()));
      setZone(zoneFmt.formatToParts(new Date()).find((p) => p.type === "timeZoneName")?.value ?? "");
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <p className={className} aria-label={`Local time in ${profile.location}`}>
      <span className="tabular-nums">{t}</span> <span className="opacity-70">{zone}</span>
    </p>
  );
}
