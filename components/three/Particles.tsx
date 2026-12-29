"use client";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { AdditiveBlending, Color, type Points } from "three";
import { glowTexture } from "./tex";

/** Round, soft stars in warm-white / cyan / sakura. */
export default function Particles({ count, still }: { count: number; still?: boolean }) {
  const ref = useRef<Points>(null);
  const map = useMemo(() => glowTexture([[0, "rgba(255,255,255,1)"], [0.3, "rgba(255,255,255,.7)"], [1, "rgba(255,255,255,0)"]], 64), []);
  const { pos, col } = useMemo(() => {
    const pos = new Float32Array(count * 3), col = new Float32Array(count * 3);
    const palette = [new Color("#fff1d6"), new Color("#ffc400"), new Color("#ff6a00")];
    for (let i = 0; i < count; i++) {
      const r = 3 + Math.random() * 6, th = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1);
      pos.set([r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph) * 0.7, r * Math.sin(ph) * Math.sin(th)], i * 3);
      const c = palette[Math.floor(Math.random() * 3)];
      col.set([c.r, c.g, c.b], i * 3);
    }
    return { pos, col };
  }, [count]);
  useFrame((s, dt) => {
    if (!ref.current || still) return;
    ref.current.rotation.y += dt * 0.02;
    (ref.current.material as { opacity: number }).opacity = 0.8 + Math.sin(s.clock.elapsedTime * 1.3) * 0.15; // slow twinkle
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[pos, 3]} />
        <bufferAttribute attach="attributes-color" args={[col, 3]} />
      </bufferGeometry>
      <pointsMaterial map={map} size={0.16} sizeAttenuation vertexColors transparent opacity={0.85} depthWrite={false} blending={AdditiveBlending} />
    </points>
  );
}
