"use client";
import { useRef } from "react";
import Image from "next/image";
import { gsap, MOTION_OK, useAfterPaint } from "@/lib/gsap";

interface Props { src: string; alt: string; sizes: string; className?: string; parallax?: number; priority?: boolean }

/** Clip-path wipe + inner scale settle + scroll parallax. Fills its parent (give the parent an aspect ratio). */
export default function ImageReveal({ src, alt, sizes, className = "", parallax = 8, priority }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLDivElement>(null);

  useAfterPaint(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.fromTo(box.current, { clipPath: "inset(100% 0% 0% 0%)" }, {
        clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.inOut",
        scrollTrigger: { trigger: box.current, start: "top 85%", once: true },
      });
      gsap.fromTo(img.current, { scale: 1.35 }, {
        scale: 1.12, duration: 2, ease: "expo.out",
        scrollTrigger: { trigger: box.current, start: "top 85%", once: true },
      });
      if (matchMedia("(pointer: coarse)").matches) return; // skip scrubbed parallax on phones
      gsap.fromTo(img.current, { yPercent: -parallax }, {
        yPercent: parallax, ease: "none",
        scrollTrigger: { trigger: box.current, start: "top bottom", end: "bottom top", scrub: true },
      });
    });
    return () => mm.revert();
  }, [parallax]);

  return (
    <div ref={box} className={`absolute inset-0 overflow-hidden ${className}`}>
      <div ref={img} className="absolute inset-0 scale-[1.12]"><Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" /></div>
    </div>
  );
}
