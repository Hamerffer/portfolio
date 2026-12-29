export default function Chip({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <li className={`chamfer chamfer-sm bg-white/10 shadow-[inset_0_0_0_1px_rgba(255,255,255,.22)] px-3 py-1.5 text-xs font-medium uppercase tracking-[0.16em] text-fg/80 transition-colors duration-300 hover:border-white/40 hover:text-white ${className}`}>{children}</li>;
}
