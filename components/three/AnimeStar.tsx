"use client";
import { useMemo, useRef, type MutableRefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { AdditiveBlending, BackSide, MathUtils, type Group } from "three";
import { glowTexture, streakTexture, toonRamp } from "./tex";

interface Ptr { current: { x: number; y: number } }

/**
 * Cel-shaded crystal "star": flat-faceted toon body, inverted-hull rim, layered halos, orbiting shards.
 * Everything is procedural — two toon lights (cyan/pink) give the two-tone anime shading.
 */
export function AnimeStar({ low, reduced, pointer }: { low: boolean; reduced: boolean; pointer: Ptr }) {
  const root = useRef<Group>(null);
  const spin = useRef<Group>(null);
  const shards = useRef<Group>(null);
  const ramp = useMemo(() => toonRamp(), []);
  const halo = useMemo(() => glowTexture([[0, "rgba(255,255,255,1)"], [0.25, "rgba(190,235,255,.55)"], [0.6, "rgba(255,106,0,.18)"], [1, "rgba(255,106,0,0)"]]), []);
  const halo2 = useMemo(() => glowTexture([[0, "rgba(255,150,40,.35)"], [0.5, "rgba(140,120,255,.12)"], [1, "rgba(140,120,255,0)"]]), []);

  useFrame((s, dt) => {
    if (reduced) return;
    const p = pointer.current, g = root.current!;
    g.rotation.y = MathUtils.damp(g.rotation.y, p.x * 0.5, 2.5, dt);
    g.rotation.x = MathUtils.damp(g.rotation.x, p.y * 0.3, 2.5, dt);
    g.position.y = Math.sin(s.clock.elapsedTime * 0.8) * 0.12;
    spin.current!.rotation.y += dt * 0.2;
    spin.current!.rotation.x += dt * 0.05;
    shards.current!.rotation.y += dt * 0.35;
  });

  return (
    <group ref={root}>
      <sprite scale={[11, 11, 1]}><spriteMaterial map={halo2} transparent depthWrite={false} blending={AdditiveBlending} /></sprite>
      <sprite scale={[6.2, 6.2, 1]}><spriteMaterial map={halo} transparent depthWrite={false} blending={AdditiveBlending} /></sprite>

      <group ref={spin} scale={[0.85, 1.35, 0.85]}>
        <mesh>
          <icosahedronGeometry args={[1.2, 0]} />
          <meshToonMaterial color="#ffd9a8" gradientMap={ramp} emissive="#ff6a00" emissiveIntensity={0.14} transparent opacity={0.92} />
        </mesh>
        <mesh scale={1.07}>
          <icosahedronGeometry args={[1.2, 0]} />
          <meshBasicMaterial color="#ff6a00" side={BackSide} />
        </mesh>
      </group>

      <group rotation={[1.2, 0.2, 0.3]}>
        <mesh><torusGeometry args={[2.35, 0.012, 8, low ? 96 : 192]} /><meshBasicMaterial color="#ffe6c0" transparent opacity={0.7} /></mesh>
      </group>

      <group ref={shards} rotation={[0.3, 0, 0.4]}>
        {[0, 1, 2, 3, 4].map((i) => {
          const a = (i / 5) * Math.PI * 2, r = 2.35 + (i % 2) * 0.35;
          return (
            <mesh key={i} position={[Math.cos(a) * r, Math.sin(i * 1.7) * 0.35, Math.sin(a) * r]} scale={0.12 + (i % 3) * 0.05} rotation={[i, i * 2, 0]}>
              <octahedronGeometry args={[1, 0]} />
              <meshToonMaterial color={i % 2 ? "#ffe08a" : "#ffd9a8"} gradientMap={ramp} emissive={i % 2 ? "#ffc400" : "#ff8a00"} emissiveIntensity={0.7} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

/** A handful of shooting stars sweeping diagonally and respawning off-screen. */
export function FallingStars({ count, still }: { count: number; still?: boolean }) {
  const tex = useMemo(() => streakTexture(), []);
  const items = useMemo(() => Array.from({ length: count }, (_, i) => ({
    x: (Math.random() - 0.3) * 16, y: Math.random() * 7 - 1, speed: 1.4 + Math.random() * 1.6, len: 1.6 + Math.random() * 2.2, z: -2 - Math.random() * 4, off: i,
  })), [count]);
  const refs = useRef<(Group | null)[]>([]);
  const ANG = -0.55; // radians, down-left travel
  useFrame((_, dt) => {
    if (still) return;
    items.forEach((it, i) => {
      it.x -= Math.cos(ANG) * it.speed * dt * 1.8; it.y += Math.sin(ANG) * it.speed * dt * 1.8;
      if (it.x < -10 || it.y < -6) { it.x = 4 + Math.random() * 9; it.y = 3 + Math.random() * 4; }
      refs.current[i]?.position.set(it.x, it.y, it.z);
    });
  });
  return (
    <>
      {items.map((it, i) => (
        <group key={i} ref={(g) => { refs.current[i] = g; }} position={[it.x, it.y, it.z]} rotation={[0, 0, Math.PI + ANG]}>
          <mesh position={[it.len / 2, 0, 0]}>
            <planeGeometry args={[it.len, 0.09]} />
            <meshBasicMaterial map={tex} transparent depthWrite={false} blending={AdditiveBlending} />
          </mesh>
        </group>
      ))}
    </>
  );
}

export type PointerRef = MutableRefObject<{ x: number; y: number }>;
