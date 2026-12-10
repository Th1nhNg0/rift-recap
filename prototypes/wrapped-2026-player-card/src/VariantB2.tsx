// PROTOTYPE iteration B2 "Impact": B's full-bleed splash, but every beat hits hard.
// Black open → flash → splash slams in; gold light sweep on the name; numbers slam down with shake and a
// burst; on the tease the art drains to red with an RGB-split glitch; a closing verdict punches in.
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { card } from "./data";
import { Embers, Flash, count, shake, shimmer } from "./fx";
import { fontFamily } from "./font";

const PRAISE = 95;
const TEASE = 175;
const VERDICT = 250;

const Slam = ({ at, value, color, label, games }: { at: number; value: number; color: string; label: string; games: number }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - at, fps, config: { damping: 11, mass: 0.6 } });
  const scale = interpolate(s, [0, 1], [3.2, 1]);
  const blur = interpolate(s, [0, 0.8, 1], [18, 2, 0]);
  return (
    <div style={{ opacity: frame >= at ? 1 : 0, transform: `scale(${scale})`, filter: `blur(${blur}px)`, transformOrigin: "left center" }}>
      <div style={{ fontSize: 300, fontWeight: 900, lineHeight: 0.95, color, letterSpacing: -12, textShadow: `0 0 60px ${color}88` }}>
        {count(frame, at, value, 22)}%
      </div>
      <div style={{ fontSize: 64, fontWeight: 800, color: "#f0e6d2" }}>{label}</div>
      <div style={{ fontSize: 42, color: "#a09b8c" }}>{games} game</div>
    </div>
  );
};

export const VariantB2 = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 8, fps, config: { damping: 14 } });
  const zoom = interpolate(enter, [0, 1], [1.5, 1.08]) + frame * 0.0006;
  const red = interpolate(frame, [TEASE, TEASE + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const glitch = frame >= TEASE && frame < TEASE + 10 ? (frame % 2 ? 18 : -18) : 0;
  const nameIn = spring({ frame: frame - 22, fps, config: { damping: 200 } });
  const praiseOut = interpolate(frame, [TEASE - 8, TEASE], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const verdict = spring({ frame: frame - VERDICT, fps, config: { damping: 9 } });
  const shakeAll = [shake(frame, PRAISE + 4, 26), shake(frame, TEASE + 4, 40), shake(frame, VERDICT + 3, 22)].find((t) => t !== "none") ?? "none";

  const art = (extra: React.CSSProperties) => (
    <Img src={staticFile("splash.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "45% 0%", ...extra }} />
  );

  return (
    <AbsoluteFill style={{ fontFamily, background: "black", overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `${shakeAll} scale(${zoom})`, transformOrigin: "45% 30%", opacity: frame < 8 ? 0 : 1 }}>
        {glitch !== 0 && <AbsoluteFill style={{ transform: `translateX(${glitch}px)`, mixBlendMode: "screen", opacity: 0.7, filter: "sepia(1) hue-rotate(-50deg) saturate(6)" }}>{art({})}</AbsoluteFill>}
        <AbsoluteFill style={{ filter: `grayscale(${red}) brightness(${1 - red * 0.35})` }}>{art({})}</AbsoluteFill>
        <AbsoluteFill style={{ background: "#e84057", mixBlendMode: "multiply", opacity: red * 0.75 }} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.45) 20%, rgba(0,0,0,0) 36%, rgba(0,0,0,0.25) 52%, rgba(0,0,0,0.96) 78%)" }} />
      <Embers color={red > 0.5 ? "#ff5a6e" : "#f6c56b"} speed={1 + red} />

      <div style={{ position: "absolute", top: 140, left: 80, right: 80, transform: shakeAll }}>
        <div style={{ fontSize: 40, letterSpacing: 16, fontWeight: 600, opacity: nameIn, ...shimmer(frame, 30) }}>WRAPPED 2026</div>
        <div style={{ fontSize: 132, fontWeight: 900, lineHeight: 1.05, marginTop: 16, opacity: nameIn, transform: `translateY(${(1 - nameIn) * 40}px)`, ...shimmer(frame, 40) }}>
          {card.name}
        </div>
        <div style={{ fontSize: 44, color: "#d8d0c0", opacity: nameIn }}>{card.role} · {card.champion.name} {card.champion.games} game</div>
      </div>

      <div style={{ position: "absolute", left: 80, right: 60, bottom: 260, transform: shakeAll }}>
        {frame < TEASE ? (
          <div style={{ opacity: praiseOut }}>
            <Slam at={PRAISE} value={card.praise.value} color="#0ac8b9" label={card.praise.label} games={card.praise.games} />
          </div>
        ) : (
          <Slam at={TEASE} value={card.tease.value} color="#ff4d63" label={card.tease.label} games={card.tease.games} />
        )}
      </div>

      <div style={{ position: "absolute", bottom: 110, width: "100%", textAlign: "center", fontSize: 72, fontWeight: 900, color: "white", opacity: frame >= VERDICT ? 1 : 0, transform: `scale(${interpolate(verdict, [0, 1], [2.2, 1])}) rotate(-3deg)` }}>
        <span style={{ background: "#ff4d63", padding: "8px 28px" }}>−27% KHI CÓ ANH EM</span>
      </div>

      <Flash at={8} length={14} />
      <Flash at={PRAISE + 2} length={8} color="#0ac8b9" />
      <Flash at={TEASE + 2} length={8} color="#ff4d63" />
    </AbsoluteFill>
  );
};
