// PROTOTYPE iteration B3 "Depth": the splash is never stretched. A blurred, darkened copy fills the
// background; the sharp art floats in the middle as a tilting 3D card with a gold frame and light rays,
// embers drift in front at a different speed (parallax), and the stats rise as gold-framed plaques.
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { card } from "./data";
import { Embers, Flash, count, shake, shimmer } from "./fx";
import { fontFamily } from "./font";

const PRAISE = 100;
const TEASE = 180;
const VERDICT = 250;
const GOLD = "#c8aa6e";

const Plaque = ({ at, value, color, label, games }: { at: number; value: number; color: string; label: string; games: number }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - at, fps, config: { damping: 13 } });
  return (
    <div style={{ flex: 1, padding: "34px 30px", textAlign: "center", background: "linear-gradient(180deg, rgba(10,20,40,0.85), rgba(1,10,19,0.95))", border: `3px solid ${GOLD}`, boxShadow: `0 0 50px ${color}55, inset 0 0 40px ${color}22`, transform: `translateY(${(1 - s) * 500}px) scale(${0.7 + 0.3 * s})`, opacity: s }}>
      <div style={{ fontSize: 170, fontWeight: 900, color, lineHeight: 1, textShadow: `0 0 40px ${color}` }}>{count(frame, at, value, 28)}%</div>
      <div style={{ fontSize: 50, fontWeight: 800, color: "#f0e6d2", marginTop: 10 }}>{label}</div>
      <div style={{ fontSize: 36, color: "#a09b8c" }}>{games} game</div>
    </div>
  );
};

export const VariantB3 = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardIn = spring({ frame: frame - 6, fps, config: { damping: 16 } });
  const tiltY = interpolate(frame, [0, 300], [-14, 14]);
  const tiltX = Math.sin(frame / 40) * 4;
  const rays = interpolate(frame, [0, 300], [0, 40]);
  const nameIn = spring({ frame: frame - 30, fps, config: { damping: 200 } });
  const verdict = spring({ frame: frame - VERDICT, fps, config: { damping: 10 } });
  const red = interpolate(frame, [TEASE, TEASE + 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s = [shake(frame, TEASE + 4, 24), shake(frame, VERDICT + 3, 18)].find((t) => t !== "none") ?? "none";

  return (
    <AbsoluteFill style={{ fontFamily, background: "#010a13", overflow: "hidden", transform: s }}>
      <AbsoluteFill style={{ transform: `scale(${1.6 + frame * 0.001})` }}>
        <Img src={staticFile("splash.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", filter: `blur(28px) brightness(0.45) saturate(1.4) hue-rotate(${-red * 40}deg)` }} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: `repeating-conic-gradient(from ${rays}deg at 50% 38%, rgba(246,197,107,0.10) 0deg 6deg, transparent 6deg 18deg)`, maskImage: "radial-gradient(circle at 50% 38%, black 0%, transparent 60%)", WebkitMaskImage: "radial-gradient(circle at 50% 38%, black 0%, transparent 60%)" }} />
      <Embers count={25} speed={0.5} color="#b88a3e" />

      <div style={{ position: "absolute", top: 110, width: "100%", textAlign: "center" }}>
        <div style={{ fontSize: 40, letterSpacing: 16, fontWeight: 600, ...shimmer(frame, 20) }}>WRAPPED 2026</div>
      </div>

      <div style={{ position: "absolute", top: 230, left: 0, right: 0, display: "flex", justifyContent: "center", perspective: 1400 }}>
        <div style={{ width: 960, height: 566, transform: `rotateY(${tiltY}deg) rotateX(${tiltX}deg) scale(${cardIn})`, border: `6px solid ${GOLD}`, boxShadow: `0 40px 120px rgba(0,0,0,0.8), 0 0 80px ${red > 0.5 ? "#e8405788" : "#c8aa6e66"}`, overflow: "hidden", position: "relative" }}>
          <Img src={staticFile("splash.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", filter: `grayscale(${red * 0.8})` }} />
          <AbsoluteFill style={{ background: `linear-gradient(${100 + frame}deg, transparent 30%, rgba(255,255,255,0.18) 45%, transparent 60%)` }} />
          <AbsoluteFill style={{ background: "#e84057", mixBlendMode: "multiply", opacity: red * 0.55 }} />
        </div>
      </div>

      <div style={{ position: "absolute", top: 850, width: "100%", textAlign: "center", opacity: nameIn, transform: `translateY(${(1 - nameIn) * 30}px)` }}>
        <div style={{ fontSize: 120, fontWeight: 900, lineHeight: 1.05, ...shimmer(frame, 45) }}>{card.name}</div>
        <div style={{ fontSize: 42, color: "#a09b8c" }}>{card.role} · {card.champion.name} {card.champion.games} game</div>
      </div>

      <div style={{ position: "absolute", top: 1130, left: 60, right: 60, display: "flex", gap: 36 }}>
        <Plaque at={PRAISE} value={card.praise.value} color="#0ac8b9" label={card.praise.label} games={card.praise.games} />
        <Plaque at={TEASE} value={card.tease.value} color="#ff4d63" label={card.tease.label} games={card.tease.games} />
      </div>

      <div style={{ position: "absolute", bottom: 150, width: "100%", textAlign: "center", opacity: frame >= VERDICT ? 1 : 0, transform: `scale(${interpolate(verdict, [0, 1], [2, 1])})` }}>
        <span style={{ fontSize: 66, fontWeight: 900, color: "#ff4d63", textShadow: "0 0 30px #ff4d63" }}>−27% khi có anh em</span>
      </div>

      <Embers count={18} speed={1.6} color="#ffd27a" />
      <Flash at={6} length={16} />
      <Flash at={TEASE + 2} length={8} color="#ff4d63" />
    </AbsoluteFill>
  );
};
