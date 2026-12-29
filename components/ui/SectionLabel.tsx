export default function SectionLabel({ index, jp, children }: { index: string; jp?: string; children: React.ReactNode }) {
  return (
    <p className="label flex items-center gap-4">
      <span className="text-accent">{index}</span>
      <span aria-hidden className="h-px w-10 bg-white/40" />
      <span>{children}</span>
      {jp && <span aria-hidden className="jp !tracking-[0.35em] text-fg/60">{jp}</span>}
    </p>
  );
}
