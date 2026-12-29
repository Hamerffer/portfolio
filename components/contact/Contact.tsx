"use client";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { contact, profile, socials } from "@/data/portfolio";
import { gsap, MOTION_OK, useIsoLayoutEffect } from "@/lib/gsap";
import SplitReveal from "@/components/animations/SplitReveal";
import MagneticButton from "@/components/ui/MagneticButton";
import SectionLabel from "@/components/ui/SectionLabel";
import { SocialGlyph } from "@/components/ui/Icons";
import { scrollToId } from "@/lib/lenis";

export default function Contact() {
  const root = useRef<HTMLElement>(null);
  useIsoLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.from(gsap.utils.selector(root)("[data-up]"), { opacity: 0, y: 40, duration: 1.2, ease: "expo.out", stagger: 0.1, scrollTrigger: { trigger: root.current, start: "top 45%", once: true } });
    });
    return () => mm.revert();
  }, []);

  const rows = [
    ...socials,
    { label: "Location", handle: profile.location, href: `https://www.google.com/maps/search/${encodeURIComponent(profile.location)}`, icon: "mail" as const, noIcon: true },
  ];

  return (
    <section ref={root} id="contact" className="p-1.5 sm:p-3 lg:p-5" aria-labelledby="contact-h">
      <div className="relative overflow-hidden rounded-[1.5rem] border-[6px] border-cream bg-[#ff6a00] px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-14 sm:px-[var(--pad)] sm:pb-8 text-ink [--color-accent:#ffffff] [--color-fg:#120c08] [--color-mute:#4a2a12] sm:rounded-[2rem] sm:border-[10px] md:pt-28">
      <div className="wrap relative">
        <SectionLabel index="05">Contact</SectionLabel>
        <h2 id="contact-h" className="display mt-10 text-[clamp(3rem,13vw,14rem)] max-md:text-[17vw]">
          <SplitReveal text={contact.heading[0]} className="block" />
          <SplitReveal text={contact.heading[1]} className="serif-it grad-text block !text-[1.1em] leading-[.95]" />
        </h2>
        <p data-up className="mt-10 max-w-md text-xl font-medium text-ink md:text-2xl">{contact.text}</p>
        <div data-up className="mt-10"><MagneticButton href={`mailto:${profile.email}`} variant="solid" strength={0.45}>{contact.cta}</MagneticButton></div>

        <ul className="mt-12 grid border-t border-ink/25 md:mt-28 md:grid-cols-2 lg:grid-cols-4">
          {rows.map((r) => (
            <li key={r.label} data-up className="border-b border-ink/25 md:border-b-0 md:border-r md:last:border-r-0">
              <a href={r.href} {...(r.label === "Email" ? {} : { target: "_blank", rel: "noopener noreferrer" })} data-cursor=""
                className="group flex h-full flex-col justify-between gap-5 py-5 transition-colors hover:bg-ink/10 md:gap-8 md:py-7 active:bg-ink/10 md:px-6 md:first:pl-0">
                <span className="label flex items-center justify-between">{r.label}<ArrowUpRight size={16} className="transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden /></span>
                <span className="flex items-center gap-3 break-all text-lg tracking-tight">
                  {!("noIcon" in r) && <SocialGlyph icon={r.icon} size={18} />}{r.handle}
                </span>
              </a>
            </li>
          ))}
        </ul>

        <footer className="mt-8 flex flex-col items-start justify-between gap-4 md:mt-20 md:gap-6 md:border-t md:border-ink/25 md:pt-8 md:flex-row md:items-center">
          <p className="label">© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <ul className="flex items-center gap-3">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} aria-label={s.label} {...(s.icon === "mail" ? {} : { target: "_blank", rel: "noopener noreferrer" })} data-cursor=""
                  className="chamfer chamfer-sm grid h-11 w-11 place-items-center bg-ink text-cream transition-transform hover:-translate-y-0.5"><SocialGlyph icon={s.icon} size={16} /></a>
              </li>
            ))}
          </ul>
          <a href="#home" onClick={(e) => { e.preventDefault(); scrollToId("home"); }} className="label inline-flex min-h-11 items-center transition-opacity hover:opacity-70">Back to top ↑</a>
        </footer>
      </div>
      </div>
    </section>
  );
}
