import type Lenis from "lenis";

let instance: Lenis | null = null;
export const setLenis = (l: Lenis | null) => { instance = l; };
export const getLenis = () => instance;

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (instance) instance.scrollTo(el, { offset: 0, duration: 1.4 });
  else el.scrollIntoView({ behavior: "smooth" });
}
export const lockScroll = (lock: boolean) => {
  if (instance) lock ? instance.stop() : instance.start();
  document.documentElement.style.overflow = lock ? "hidden" : "";
};
