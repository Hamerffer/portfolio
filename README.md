# The Digital Dimension — 3D developer portfolio

Next.js (App Router) · TypeScript · Tailwind v4 · React Three Fiber + drei · GSAP + ScrollTrigger · Lenis · Lucide

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Make it yours
Edit **`data/portfolio.ts`** only: name, role, bio, socials, email, location/timezone, projects, skills, experience.
Drop images in `public/images/` and update the paths there (placeholders are SVGs: `profile.svg`, `projects/*.svg`).

## Layout
- `components/three/` — procedural chrome scene (`HeroScene`, `ContactScene`), shared `SceneShell` (pause offscreen, adaptive DPR, error boundary) and baked `Studio` lighting. No model/HDR downloads.
- `components/animations/` — Lenis `SmoothScroll`, `SplitReveal`, `ImageReveal`, `CountUp`, desktop `Cursor`.
- `hooks/useDevice.ts` — WebGL / reduced-motion / mobile probe that drives the cheaper 3D tier.

## Behaviour notes
- 3D is dynamically imported, mounted after the preloader, and replaced by a CSS orb if WebGL is missing or throws.
- `prefers-reduced-motion`: no smooth-scroll, no entrance/scroll animation, static 3D frame.
- Skills show a constellation on ≥768px and a plain chip list below.
