// PROTOTYPE variant B: "Cinematic splash". Full-bleed champion splash art with a slow push-in,
// a gold Hextech-style name reveal, and both stats as lower-third panels over the art.
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { card } from "./data";
import { fontFamily } from "./font";

const GOLD = "#c8aa6e";

const Panel = ({ start, label, value, games, color }: { start: number; label: string; value: number; games: number; color: string }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - start, fps, config: { damping: 18 } });
  const v = Math.round(interpolate(frame - start, [0, 35], [0, value], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 40, padding: "36px 50px", background: "rgba(1,10,19,0.82)", borderLeft: `10px solid ${color}`, transform: `translateX(${(1 - s) * 1100}px)`, opacity: s }}>
      <div style={{ fontSize: 170, fontWeight: 900, color, width: 400 }}>{v}%</div>
      <div>
        <div style={{ fontSize: 58, fontWeight: 800, color: "#f0e6d2" }}>{label}</div>
        <div style={{ fontSize: 40, color: "#a09b8c" }}>{games} game</div>
      </div>
    </div>
  );
};

export const VariantB = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const zoom = interpolate(frame, [0, 300], [1.05, 1.22]);
  const nameIn = spring({ frame: frame - 15, fps, config: { damping: 200 } });
  const line = interpolate(frame, [5, 40], [0, 1], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ fontFamily, background: "#010a13" }}>
      <AbsoluteFill style={{ transform: `scale(${zoom})`, transformOrigin: "45% 30%" }}>
        <Img src={staticFile("splash.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "45% 0%" }} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(1,10,19,0.9) 0%, rgba(1,10,19,0.5) 22%, rgba(1,10,19,0) 38%, rgba(1,10,19,0.2) 55%, rgba(1,10,19,0.95) 80%)" }} />
      <div style={{ position: "absolute", top: 150, left: 80, right: 80 }}>
        <div style={{ fontSize: 44, letterSpacing: 14, color: GOLD, fontWeight: 600 }}>WRAPPED 2026</div>
        <div style={{ height: 4, width: `${line * 100}%`, background: GOLD, margin: "24px 0" }} />
        <div style={{ fontSize: 120, fontWeight: 900, color: "#f0e6d2", opacity: nameIn, letterSpacing: interpolate(nameIn, [0, 1], [30, 0]) }}>{card.name}</div>
        <div style={{ fontSize: 46, color: "#a09b8c", opacity: nameIn }}>
          {card.role} · {card.champion.name} {card.champion.games} game
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 220, left: 0, right: 60, display: "flex", flexDirection: "column", gap: 36 }}>
        <Panel start={80} label={card.praise.label} value={card.praise.value} games={card.praise.games} color="#0ac8b9" />
        <Panel start={160} label={card.tease.label} value={card.tease.value} games={card.tease.games} color="#e84057" />
      </div>
    </AbsoluteFill>
  );
};
