"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, Code, X } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { gsap } from "@/lib/gsap";
import { lockScroll } from "@/lib/lenis";
import Chip from "@/components/ui/Chip";

/** Native <dialog>: focus trap, Esc, and focus-restore come for free. GSAP only handles the slide. */
export default function ProjectDialog({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const dlg = useRef<HTMLDialogElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const closing = useRef(false);
  const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    const d = dlg.current!;
    if (project && !d.open) {
      closing.current = false;
      d.showModal();
      lockScroll(true);
      if (!reduced()) {
        gsap.fromTo(panel.current, { xPercent: 100 }, { xPercent: 0, duration: 0.8, ease: "expo.out" });
        gsap.fromTo(panel.current!.querySelectorAll("[data-d]"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.9, ease: "expo.out", stagger: 0.06, delay: 0.25 });
      }
    }
  }, [project]);

  const requestClose = () => {
    const d = dlg.current!;
    if (closing.current || !d.open) return;
    closing.current = true;
    if (reduced()) return d.close();
    gsap.to(panel.current, { xPercent: 100, duration: 0.55, ease: "expo.in", onComplete: () => d.close() });
  };

  return (
    <dialog
      ref={dlg}
      aria-labelledby="dlg-title"
      onCancel={(e) => { e.preventDefault(); requestClose(); }}
      onClose={() => { lockScroll(false); closing.current = false; onClose(); }}
      onClick={(e) => { if (e.target === dlg.current) requestClose(); }}
      className="m-0 h-[100dvh] max-h-none w-screen max-w-none overflow-hidden bg-transparent p-0 text-fg backdrop:bg-black/70 backdrop:backdrop-blur-sm"
    >
      <div ref={panel} className="absolute inset-y-0 right-0 w-full max-w-[36rem] overflow-y-auto overscroll-contain border-l border-white/10 bg-char/95 backdrop-blur-xl" data-lenis-prevent>
        {project && (
          <div className="p-6 pb-16 md:p-10">
            <div data-d className="flex items-center justify-between">
              <p className="label">{project.category} · {project.year}</p>
              <button type="button" onClick={requestClose} aria-label="Close project details" className="chamfer chamfer-sm grid h-11 w-11 place-items-center bg-white/10 transition-colors hover:bg-white hover:text-ink"><X size={18} /></button>
            </div>
            <div data-d className="relative mt-8 aspect-[16/10] overflow-hidden rounded-2xl border border-white/10">
              <Image src={project.image} alt={project.imageAlt} fill sizes="576px" className="object-cover" />
            </div>
            <h3 id="dlg-title" data-d className="display mt-10 text-6xl">{project.title}</h3>
            <p data-d className="label mt-4 !text-accent">{project.role}</p>
            <p data-d className="mt-6 leading-relaxed text-fg/75">{project.details}</p>
            <ul data-d className="mt-8 divide-y divide-white/10 border-y border-white/10">
              {project.highlights.map((h, i) => (
                <li key={h} className="flex gap-4 py-3.5 text-sm"><span className="label !text-accent">0{i + 1}</span>{h}</li>
              ))}
            </ul>
            <ul data-d className="mt-8 flex flex-wrap gap-2" aria-label="Technology stack">{project.stack.map((s) => <Chip key={s}>{s}</Chip>)}</ul>
            <div data-d className="mt-10 flex flex-wrap gap-3">
              {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 chamfer bg-accent px-6 text-[0.75rem] font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:bg-[#ffb347]">Live demo <ArrowUpRight size={16} aria-hidden /></a>}
              {project.sourceUrl && <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 chamfer bg-white/10 px-6 text-[0.75rem] font-medium uppercase tracking-[0.14em] transition-colors hover:border-white"><Code size={16} aria-hidden /> Source code</a>}
            </div>
          </div>
        )}
      </div>
    </dialog>
  );
}
