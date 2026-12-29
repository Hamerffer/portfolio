import { CanvasTexture, DataTexture, NearestFilter, RGBAFormat, SRGBColorSpace } from "three";

/** Soft radial glow sprite texture, drawn once on a canvas (no image downloads). */
export function glowTexture(stops: [number, string][], size = 128) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d")!;
  const grd = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  stops.forEach(([o, col]) => grd.addColorStop(o, col));
  g.fillStyle = grd;
  g.fillRect(0, 0, size, size);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  return t;
}

/** Shooting-star streak: bright head on the right, tail fading to the left. */
export function streakTexture() {
  const c = document.createElement("canvas");
  c.width = 256; c.height = 16;
  const g = c.getContext("2d")!;
  const grd = g.createLinearGradient(0, 0, 256, 0);
  grd.addColorStop(0, "rgba(255,106,0,0)");
  grd.addColorStop(0.7, "rgba(255,230,190,.6)");
  grd.addColorStop(1, "rgba(255,255,255,1)");
  g.fillStyle = grd;
  g.beginPath(); g.ellipse(128, 8, 128, 3.5, 0, 0, Math.PI * 2); g.fill();
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  return t;
}

/** 3-band cel-shading ramp for MeshToonMaterial. */
export function toonRamp(bands: number[] = [45, 120, 255]) {
  const data = new Uint8Array(bands.flatMap((v) => [v, v, v, 255]));
  const t = new DataTexture(data, bands.length, 1, RGBAFormat);
  t.minFilter = t.magFilter = NearestFilter;
  t.needsUpdate = true;
  return t;
}
