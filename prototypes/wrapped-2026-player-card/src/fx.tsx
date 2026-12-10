// PROTOTYPE, throwaway (issue #7): small effects shared by the B2 and B3 iterations.
import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";

/** Floating embers drifting upwards; deterministic so every render is identical. */
export const Embers = ({ count = 40, color = "#f6c56b", speed = 1 }: { count?: number; color?: string; speed?: number }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {Array.from({ length: count }, (_, i) => {
        const x = random(`x${i}`) * 1080;
        const size = 4 + random(`s${i}`) * 10;
        const v = (0.8 + random(`v${i}`) * 2.2) * speed;
        const y = 1920 + 100 - ((frame * v * 4 + random(`y${i}`) * 2100) % 2200);
        const sway = Math.sin(frame / 20 + i) * 30;
        const flicker = 0.4 + 0.6 * Math.abs(Math.sin(frame / 7 + i * 3));
        return (
          <div key={i} style={{ position: "absolute", left: x + sway, top: y, width: size, height: size, borderRadius: size, background: color, opacity: flicker, boxShadow: `0 0 ${size * 3}px ${color}` }} />
        );
      })}
    </AbsoluteFill>
  );
};

/** Screen shake that decays after `at`. Returns a CSS transform. */
export const shake = (frame: number, at: number, strength = 30, length = 14) => {
  const t = frame - at;
  if (t < 0 || t > length) return "none";
  const k = strength * (1 - t / length);
  return `translate(${Math.sin(t * 9.1) * k}px, ${Math.cos(t * 7.3) * k}px)`;
};

/** A white flash peaking at `at`. */
export const Flash = ({ at, length = 10, color = "white" }: { at: number; length?: number; color?: string }) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [at - 2, at, at + length], [0, 0.85, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return <AbsoluteFill style={{ background: color, opacity: o, mixBlendMode: "screen" }} />;
};

/** Counts 0 → value over `length` frames, starting at `at`. */
export const count = (frame: number, at: number, value: number, length = 30) =>
  Math.round(interpolate(frame - at, [0, length], [0, value], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: (t) => 1 - Math.pow(1 - t, 3) }));

/** Gold text with a light sweep passing across it at `at`. */
export const shimmer = (frame: number, at: number) => {
  const p = interpolate(frame - at, [0, 30], [-60, 160], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return {
    backgroundImage: `linear-gradient(110deg, #c8aa6e 0%, #f0e6d2 ${p - 10}%, #ffffff ${p}%, #f0e6d2 ${p + 10}%, #c8aa6e 100%)`,
    WebkitBackgroundClip: "text" as const,
    backgroundClip: "text" as const,
    color: "transparent",
  };
};
