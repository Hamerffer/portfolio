"use client";
import { useRef } from "react";
import { experience } from "@/data/portfolio";
import { gsap, MOTION_OK, ScrollTrigger, useIsoLayoutEffect } from "@/lib/gsap";
import SplitReveal from "@/components/animations/SplitReveal";
import SectionLabel from "@/components/ui/SectionLabel";
import Chip from "@/components/ui/Chip";

export default function Experience() {
  const root = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const items = gsap.utils.toArray<HTMLElement>(".tl-item", root.current);
      items.forEach((li) => {
        // rail fills as you scroll through the entry; dot + year light up when it passes 60% of the viewport
        gsap.fromTo(li.querySelector(".tl-fill"), { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: li, start: "top 60%", end: "bottom 60%", scrub: true } });
        ScrollTrigger.create({ trigger: li, start: "top 60%", onEnter: () => li.setAttribute("data-on", ""), onLeaveBack: () => li.removeAttribute("data-on") });
        gsap.from(li.querySelectorAll("[data-tl]"), { opacity: 0, y: 36, duration: 1.1, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger: li, start: "top 80%", once: true } });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} id="experience" className="section" aria-labelledby="exp-h">
      <style>{`.tl-item[data-on] .tl-dot{background:#fff;border-color:#fff;box-shadow:0 0 0 6px rgba(255,106,0,.3),0 0 30px rgba(255,106,0,.9)}.tl-item[data-on] .tl-year{color:#fff;-webkit-text-stroke-color:transparent}`}</style>
      <div className="wrap">
        <SectionLabel index="04">Experience</SectionLabel>
        <h2 id="exp-h" className="display mt-10 text-[clamp(2.8rem,9vw,9.5rem)] max-md:text-[12vw]">
          <SplitReveal text="The" className="block" />
          <SplitReveal text="journey" className="serif-it grad-text block !text-[1.1em] leading-[.9]" />
        </h2>

        <ol className="mt-12 md:mt-32">
          {experience.map((e) => (
            <li key={e.title} className="tl-item grid grid-cols-[1.5rem_1fr] gap-x-5 pb-12 last:pb-0 md:grid-cols-[1fr_3rem_1.4fr] md:gap-x-10 md:pb-28">
              <div className="hidden text-right md:block">
                <span aria-hidden className="tl-year display outline-text inline-block text-[clamp(5rem,12vw,11rem)] transition-[color,-webkit-text-stroke-color] duration-700">{e.year}</span>
              </div>

              <div className="relative flex justify-center" aria-hidden>
                <span className="absolute inset-y-0 w-px bg-white/25" />
                <span className="tl-fill absolute inset-y-0 w-px origin-top bg-gradient-to-b from-accent to-accent2" />
                <span className="tl-dot relative z-10 mt-3 h-3 w-3 rounded-full border border-white/40 bg-panel transition-all duration-700 md:mt-8" />
              </div>

              <div className="md:pt-6">
                <p data-tl className="label !text-accent md:sr-only">{e.year}</p>
                <h3 data-tl className="display mt-2 text-[clamp(1.8rem,3.6vw,3.2rem)] leading-[0.95] md:mt-0">{e.title}</h3>
                <p data-tl className="label mt-4">{e.company}</p>
                <p data-tl className="label mt-1 !text-accent">{e.period}</p>
                <p data-tl className="mt-5 max-w-xl leading-relaxed text-fg/70">{e.description}</p>
                <ul data-tl className="mt-6 flex flex-wrap gap-2">{e.tags.map((t) => <Chip key={t}>{t}</Chip>)}</ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
