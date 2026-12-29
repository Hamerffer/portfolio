"use client";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";

class Boundary extends Component<{ onError: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onError(); }
  render() { return this.state.failed ? null : this.props.children; }
}

interface Props {
  children: ReactNode;
  low: boolean;
  reduced: boolean;
  onReady?: () => void;
  onError?: () => void;
  fov?: number;
  z?: number;
  className?: string;
}

/** Shared Canvas wrapper: pauses offscreen, demand-renders for reduced motion, reports failure so the CSS fallback stays. */
export default function SceneShell({ children, low, reduced, onReady, onError, fov = 35, z = 7, className = "" }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={box} className={`absolute inset-0 ${className}`} aria-hidden>
      <Boundary onError={() => onError?.()}>
        <Canvas
          frameloop={reduced ? "demand" : visible ? "always" : "never"}
          dpr={low ? [1, 1.25] : [1, 1.75]}
          camera={{ position: [0, 0, z], fov }}
          gl={{ antialias: !low, alpha: true, powerPreference: "high-performance" }}
          onCreated={() => onReady?.()}
        >
          <ambientLight intensity={0.45} color="#b0a090" />
          <directionalLight position={[-4, 4, 4]} intensity={3.2} color="#ffc400" />
          <directionalLight position={[4, -3, 3]} intensity={2.8} color="#ff5a00" />
          {children}
        </Canvas>
      </Boundary>
    </div>
  );
}
