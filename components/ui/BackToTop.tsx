"use client";
import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { scrollToId } from "@/lib/lenis";

// Sections with their own sticky UI or a back-to-top link: the floating button would collide there.
const QUIET = ["projects", "contact"];

/** Floating back-to-top for phones. Shows after the hero, hides inside QUIET sections. */
export default function BackToTop() {
  const [scrolled, setScrolled] = useState(false);
  const [quiet, setQuiet] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > window.innerHeight * 1.4);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    const inView = new Set<string>();
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => (e.isIntersecting ? inView.add(e.target.id) : inView.delete(e.target.id)));
      setQuiet(inView.size > 0);
    }, { rootMargin: "-40% 0px -40% 0px" });
    QUIET.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  const show = scrolled && !quiet;
  return (
    <button type="button" aria-label="Back to top" tabIndex={show ? 0 : -1} onClick={() => scrollToId("home")}
      className={`fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 z-[110] grid h-12 w-12 place-items-center rounded-full bg-accent text-ink shadow-[0_10px_30px_-8px_rgba(0,0,0,.7)] transition-all duration-300 active:scale-90 md:hidden ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}>
      <ArrowUp size={20} aria-hidden />
    </button>
  );
}
