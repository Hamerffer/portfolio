"use client";
import { useRef, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "@/lib/gsap";

interface Props {
  children: ReactNode;
  href: string;
  variant?: "solid" | "ghost";
  onClick?: (e: React.MouseEvent) => void;
  external?: boolean;
  strength?: number;
  className?: string;
}

/** Pill CTA that leans toward the pointer (desktop only). Touch/reduced-motion get a plain link. */
export default function MagneticButton({ children, href, variant = "ghost", onClick, external, strength = 0.35, className = "" }: Props) {
  const wrap = useRef<HTMLAnchorElement>(null);
  const inner = useRef<HTMLSpanElement>(null);
  const q = useRef<{ x: gsap.QuickToFunc; y: gsap.QuickToFunc; ix: gsap.QuickToFunc; iy: gsap.QuickToFunc } | null>(null);

  const enabled = () => matchMedia("(hover: hover) and (pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches;

  const move = (e: React.PointerEvent) => {
    if (!enabled() || !wrap.current) return;
    if (!q.current) {
      const o = { duration: 0.6, ease: "elastic.out(1, 0.5)" };
      q.current = {
        x: gsap.quickTo(wrap.current, "x", o), y: gsap.quickTo(wrap.current, "y", o),
        ix: gsap.quickTo(inner.current!, "x", o), iy: gsap.quickTo(inner.current!, "y", o),
      };
    }
    const r = wrap.current.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
    q.current.x(dx * strength); q.current.y(dy * strength);
    q.current.ix(dx * strength * 0.5); q.current.iy(dy * strength * 0.5);
  };
  const leave = () => { q.current?.x(0); q.current?.y(0); q.current?.ix(0); q.current?.iy(0); };

  const base = "group relative inline-flex min-h-12 items-center gap-3 chamfer overflow-hidden px-8 active:scale-[.97] text-[0.9rem] font-bold uppercase tracking-[0.16em] transition-colors duration-500";
  const look = variant === "solid"
    ? "bg-accent text-black hover:text-black"
    : "text-white glass hover:bg-white/10";

  return (
    <a
      ref={wrap} href={href} onClick={onClick} onPointerMove={move} onPointerLeave={leave} data-cursor=""
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`${base} ${look} ${className}`}
    >
      <span aria-hidden className={`absolute inset-0 origin-bottom scale-y-0 rounded-[inherit] transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:scale-y-100 ${variant === "solid" ? "bg-gradient-to-r from-[#ffe3b8] to-[#ffb0d4]" : "bg-white/10"}`} />
      <span ref={inner} className="relative flex items-center gap-3">
        {children}
        <ArrowUpRight size={16} className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
      </span>
    </a>
  );
}
