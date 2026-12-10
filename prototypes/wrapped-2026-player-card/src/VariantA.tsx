// PROTOTYPE variant A: "Kinetic type". Flat, loud colour fields and giant numbers, Spotify-Wrapped style.
// No images: the story is carried by typography, colour cuts and a shaking counter.
import { AbsoluteFill, Easing, interpolate, Sequence, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { card } from "./data";
import { fontFamily } from "./font";

const Counter = ({ to, color }: { to: number; color: string }) => {
  const frame = useCurrentFrame();
  const v = interpolate(frame, [0, 40], [0, to], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  return <div style={{ fontSize: 420, fontWeight: 900, lineHeight: 0.9, color, letterSpacing: -20 }}>{Math.round(v)}%</div>;
};

const Intro = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = card.name.split(" ");
  return (
    <AbsoluteFill style={{ background: "#7c3aed", padding: 90, justifyContent: "center" }}>
      {words.map((w, i) => {
        const s = spring({ frame: frame - i * 6, fps, config: { damping: 12 } });
        return (
          <div key={i} style={{ fontSize: 200, fontWeight: 900, color: "#fef08a", lineHeight: 1, transform: `translateX(${(1 - s) * -1200}px) rotate(${(1 - s) * -8}deg)` }}>
            {w}
          </div>
        );
      })}
      <div style={{ marginTop: 50, fontSize: 56, fontWeight: 600, color: "white", opacity: interpolate(frame, [25, 40], [0, 1], { extrapolateRight: "clamp" }) }}>
        {card.games} game · thắng {card.winRate}%
      </div>
    </AbsoluteFill>
  );
};

const Stat = ({ bg, fg, label, value, games, shake }: { bg: string; fg: string; label: string; value: number; games: number; shake?: boolean }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 9 } });
  const jitter = shake && frame > 45 ? Math.sin(frame * 2.3) * 10 : 0;
  return (
    <AbsoluteFill style={{ background: bg, padding: 90, justifyContent: "center" }}>
      <div style={{ fontSize: 90, fontWeight: 800, color: fg, transform: `scale(${pop})`, transformOrigin: "left" }}>{label}</div>
      <div style={{ transform: `translateX(${jitter}px)` }}>
        <Counter to={value} color={fg} />
      </div>
      <div style={{ fontSize: 60, fontWeight: 600, color: fg, opacity: 0.8 }}>tỷ lệ thắng · {games} game</div>
    </AbsoluteFill>
  );
};

const Punchline = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#111", justifyContent: "center", alignItems: "center", padding: 90 }}>
      <div style={{ fontSize: 110, fontWeight: 900, color: "white", textAlign: "center", opacity: interpolate(frame, [0, 10], [0, 1]) }}>
        Anh em là <span style={{ color: "#f43f5e" }}>tạ</span>?
      </div>
    </AbsoluteFill>
  );
};

export const VariantA = () => (
  <AbsoluteFill style={{ fontFamily }}>
    <Sequence durationInFrames={70}><Intro /></Sequence>
    <Sequence from={70} durationInFrames={95}>
      <Stat bg="#a3e635" fg="#14532d" label={card.praise.label} value={card.praise.value} games={card.praise.games} />
    </Sequence>
    <Sequence from={165} durationInFrames={95}>
      <Stat bg="#fb7185" fg="#4c0519" label={card.tease.label} value={card.tease.value} games={card.tease.games} shake />
    </Sequence>
    <Sequence from={260}><Punchline /></Sequence>
  </AbsoluteFill>
);
