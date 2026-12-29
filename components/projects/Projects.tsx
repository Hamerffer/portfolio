"use client";
import { useState } from "react";
import dynamic from "next/dynamic";
import { projects, type Project } from "@/data/portfolio";
import SplitReveal from "@/components/animations/SplitReveal";
import SectionLabel from "@/components/ui/SectionLabel";
import ProjectShowcase from "./ProjectShowcase";
import TechMarquee from "./TechMarquee";

const MARQUEE = Array.from(new Set(projects.flatMap((p) => p.stack))).slice(0, 10);
const ProjectDialog = dynamic(() => import("./ProjectDialog"), { ssr: false });

export default function Projects() {
  const [active, setActive] = useState<Project | null>(null);
  const [opened, setOpened] = useState(false); // load the dialog chunk on first open
  const open = (p: Project) => { setOpened(true); setActive(p); };
  return (
    <section id="projects" className="section" aria-labelledby="projects-h">
      <div className="wrap">
        <div className="flex items-end justify-between gap-6">
          <div>
            <SectionLabel index="02">Selected projects</SectionLabel>
            <h2 id="projects-h" className="display mt-10 text-[clamp(2.8rem,9vw,9.5rem)] max-md:text-[12vw]">
              <SplitReveal text="Selected" className="block" />
              <SplitReveal text="work" className="serif-it grad-text block !text-[1.1em] leading-[.9]" />
            </h2>
          </div>
          <p className="label hidden pb-3 md:block">({String(projects.length).padStart(2, "0")}) — 2025 / 2026</p>
        </div>

        <div className="-mx-[var(--pad)] mt-8 md:mt-24"><TechMarquee words={MARQUEE} /></div>

        <ProjectShowcase onOpen={open} />

      </div>
      {opened && <ProjectDialog project={active} onClose={() => setActive(null)} />}
    </section>
  );
}
