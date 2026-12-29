"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { navItems, profile } from "@/data/portfolio";
import { useActiveSection } from "@/hooks/useActiveSection";
import { gsap } from "@/lib/gsap";
import { lockScroll, scrollToId } from "@/lib/lenis";

const ids = navItems.map((n) => n.id);

export default function Navigation() {
  const active = useActiveSection(ids);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const listRef = useRef<HTMLUListElement>(null);
  const [pill, setPill] = useState({ x: 0, w: 0 });
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  // animated active indicator: measure the active link, slide the pill with a CSS transition
  useLayoutEffect(() => {
    const measure = () => {
      const a = listRef.current?.querySelector<HTMLElement>(`[data-id="${active}"]`);
      if (a) setPill({ x: a.offsetLeft, w: a.offsetWidth });
    };
    measure();
    document.fonts?.ready.then(measure); // re-measure once the webfont swaps in
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [active]);

  // mobile menu open/close
  useEffect(() => {
    const el = menuRef.current;
    if (!el) return;
    lockScroll(open);
    if (open) {
      gsap.fromTo(el, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 0.7, ease: "expo.out" });
      gsap.fromTo(el.querySelectorAll("li"), { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.8, ease: "expo.out", stagger: 0.06, delay: 0.15 });
    }
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => { window.removeEventListener("keydown", esc); };
  }, [open]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    // let the scroll lock release before scrolling
    requestAnimationFrame(() => scrollToId(id));
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[120] flex items-center justify-between px-[var(--pad)] pt-[max(1rem,env(safe-area-inset-top))]">
        <a href="#home" onClick={go("home")} aria-label={`${profile.name} — home`} data-cursor=""
          className="flex items-center gap-2.5 rounded-full bg-ink py-1.5 pl-1.5 pr-4 text-cream shadow-[0_8px_30px_-10px_rgba(0,0,0,.6)] ring-1 ring-white/10">
          <Image src={profile.avatarSmall} alt="" width={36} height={36} className="h-9 w-9 rounded-full" />
          <span className="text-[0.95rem] font-semibold tracking-tight">{profile.nickname}</span>
        </a>

        <nav aria-label="Primary" className={`chamfer hidden p-1.5 transition-all duration-500 md:block bg-ink shadow-[0_8px_30px_-10px_rgba(0,0,0,.6)] ring-1 ring-white/10`}>
          <ul ref={listRef} className="relative flex">
            <span aria-hidden className="absolute inset-y-0 left-0 rounded-full bg-accent transition-[transform,width] duration-500 ease-[cubic-bezier(.7,0,.2,1)]"
              style={{ width: pill.w, transform: `translateX(${pill.x}px)`, opacity: pill.w ? 1 : 0 }} />
            {navItems.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} data-id={n.id} onClick={go(n.id)} aria-current={active === n.id ? "page" : undefined}
                  className={`relative block px-4 py-3 text-[0.78rem] font-semibold uppercase tracking-[0.14em] transition-colors duration-500 hover:text-white ${active === n.id ? "text-black hover:text-black" : "text-mute"}`}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button type="button" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
          className={`relative z-[130] grid h-12 w-12 place-items-center rounded-full ring-1 ring-white/10 md:hidden bg-ink text-cream`}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      <div id="mobile-menu" ref={menuRef} hidden={!open} className="fixed inset-0 z-[115] flex flex-col justify-between bg-ink/95 p-[var(--pad)] pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-28 backdrop-blur-xl md:hidden">
        <ul className="flex flex-col gap-1">
          {navItems.map((n, i) => (
            <li key={n.id}>
              <a href={`#${n.id}`} onClick={go(n.id)} className={`display flex items-baseline gap-4 py-2 text-[clamp(2.6rem,13vw,4.5rem)] ${active === n.id ? "text-white" : "text-white/40"}`}>
                <span className="label !text-[0.65rem]">0{i + 1}</span>{n.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-4">
          <a href={`mailto:${profile.email}`} onClick={() => setOpen(false)} className="flex min-h-12 items-center justify-center rounded-full bg-accent px-6 text-[0.95rem] font-semibold text-ink active:scale-[.97]">Get in touch</a>
          <p className="label text-center">{profile.location} · {profile.email}</p>
        </div>
      </div>
    </>
  );
}
