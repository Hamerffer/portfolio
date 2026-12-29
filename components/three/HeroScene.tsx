"use client";
import SceneShell from "./SceneShell";
import Particles from "./Particles";
import { FallingStars } from "./AnimeStar";

interface Props { low: boolean; reduced: boolean; fine: boolean; onReady?: () => void; onError?: () => void }

/** Ambient sky layer only (stars + shooting stars) — the character itself is a plain image. */
export default function HeroScene({ low, reduced, onReady, onError }: Props) {
  return (
    <SceneShell low={low} reduced={reduced} onReady={onReady} onError={onError}>
      <FallingStars count={low ? 3 : 7} still={reduced} />
      <Particles count={low ? 110 : 260} still={reduced} />
    </SceneShell>
  );
}
