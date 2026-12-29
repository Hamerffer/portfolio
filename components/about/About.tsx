"use client";
import { useRef } from "react";
import { about, profile } from "@/data/portfolio";
import { gsap, MOTION_OK, useIsoLayoutEffect } from "@/lib/gsap";
import SplitReveal from "@/components/animations/SplitReveal";
import ImageReveal from "@/components/animations/ImageReveal";
import CountUp from "@/components/animations/CountUp";
import SectionLabel from "@/components/ui/SectionLabel";

export default function About() {
  const root = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const q = gsap.utils.selector(root);
      // second heading line drifts sideways as you scroll — gentle, scrubbed
      gsap.fromTo(q(".about-line-2"), { xPercent: 4 }, { xPercent: -4, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
      gsap.from(q("[data-fade]"), { opacity: 0, y: 36, duration: 1.2, ease: "expo.out", stagger: 0.12, scrollTrigger: { trigger: q("[data-fade]")[0], start: "top 85%", once: true } });
      gsap.from(q(".stat"), { opacity: 0, y: 30, duration: 1, ease: "expo.out", stagger: 0.12, scrollTrigger: { trigger: q(".stats")[0], start: "top 90%", once: true } });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} id="about" className="section overflow-hidden" aria-labelledby="about-h">
      <div className="wrap">
        <SectionLabel index="01">About</SectionLabel>

        <h2 id="about-h" className="display mt-10 text-[clamp(2.6rem,8.6vw,9rem)] max-md:text-[11vw]">
          <SplitReveal text={about.heading[0]} className="block" />
          <span className="about-line-2 block md:pl-[12vw]">
            <SplitReveal text={about.heading[1]} className="outline-text block" />
          </span>
        </h2>

        <div className="mt-10 grid gap-10 md:mt-24 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-5">
            <div className="relative aspect-[4/5] w-full max-w-md chamfer chamfer-lg overflow-hidden bg-panel max-md:mx-auto md:max-w-none">
              <ImageReveal src={profile.avatar} alt={profile.avatarAlt} sizes="(min-width:768px) 40vw, 90vw" parallax={6} />
              <div data-fade className="glass absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl px-4 py-3">
                <span className="label !text-fg/80">{profile.name}</span>
                <span className="label">{profile.role}</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-7 md:pl-8 md:pt-16">
            <p data-fade className="text-[clamp(1.35rem,2.5vw,2.25rem)] font-light leading-[1.25] tracking-tight text-fg">
              {about.lead}
            </p>
            <div className="mt-10 grid gap-6 text-[0.98rem] leading-relaxed text-mute md:grid-cols-2">
              {about.body.map((p) => <p key={p} data-fade>{p}</p>)}
            </div>

            <dl className="stats mt-10 grid grid-cols-3 gap-3 border-t border-white/10 pt-8 md:mt-16">
              {about.stats.map((s) => (
                <div key={s.label} className="stat flex flex-col-reverse justify-end">
                  <dt className="label mt-3 max-w-[11ch] leading-relaxed">{s.label}</dt>
                  <dd className="display grad-text text-[clamp(2.4rem,6vw,5.5rem)]"><CountUp value={s.value} suffix={s.suffix} /></dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
