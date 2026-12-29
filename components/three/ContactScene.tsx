"use client";
import { useThree } from "@react-three/fiber";
import SceneShell from "./SceneShell";
import Particles from "./Particles";
import { AnimeStar, FallingStars } from "./AnimeStar";
import { usePointer } from "@/hooks/usePointer";

interface Props { low: boolean; reduced: boolean; fine: boolean; onReady?: () => void; onError?: () => void }

function Placed({ low, reduced, fine }: Omit<Props, "onReady" | "onError">) {
  const pointer = usePointer(fine && !reduced);
  const viewport = useThree((s) => s.viewport);
  const size = useThree((s) => s.size);
  const wide = size.width > 900;
  // size in pixels (~460px, less on phones) so it never swamps the heading
  const s = (Math.min(460, size.width * 0.8) * (viewport.width / size.width)) / 5;
  return (
    <group position={[wide ? viewport.width * 0.29 : 0, wide ? 0 : viewport.height * 0.3, 0]} scale={s}>
      <AnimeStar low={low} reduced={reduced} pointer={pointer} />
    </group>
  );
}

export default function ContactScene({ low, reduced, fine, onReady, onError }: Props) {
  return (
    <SceneShell low={low} reduced={reduced} onReady={onReady} onError={onError} z={6}>
      <Placed low={low} reduced={reduced} fine={fine} />
      <FallingStars count={low ? 2 : 5} still={reduced} />
      <Particles count={low ? 60 : 160} still={reduced} />
    </SceneShell>
  );
}
