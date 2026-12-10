// PROTOTYPE variant C: "Versus chart". The screen splits into two halves that face off like a matchup:
// alone vs with friends, each a filling ring, with the player's champion icon on the dividing line.
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { card } from "./data";
import { fontFamily } from "./font";

const R = 230;
const C = 2 * Math.PI * R;

const Ring = ({ start, value, color, label, games }: { start: number; value: number; color: string; label: string; games: number }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame - start, [0, 45], [0, value / 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const appear = interpolate(frame - start, [-10, 5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 60, opacity: appear }}>
      <div style={{ position: "relative", width: 2 * R + 60, height: 2 * R + 60 }}>
        <svg width={2 * R + 60} height={2 * R + 60} style={{ transform: "rotate(-90deg)" }}>
          <circle cx={R + 30} cy={R + 30} r={R} stroke="#1e293b" strokeWidth={48} fill="none" />
          <circle cx={R + 30} cy={R + 30} r={R} stroke={color} strokeWidth={48} fill="none" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - p)} />
        </svg>
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 150, fontWeight: 900, color: "white" }}>
          {Math.round(p * 100)}%
        </div>
      </div>
      <div style={{ width: 300 }}>
        <div style={{ fontSize: 64, fontWeight: 800, color }}>{label}</div>
        <div style={{ fontSize: 44, color: "#94a3b8" }}>{games} game</div>
      </div>
    </div>
  );
};

export const VariantC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const badge = spring({ frame: frame - 5, fps, config: { damping: 10 } });
  const verdict = interpolate(frame, [230, 245], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ fontFamily, background: "radial-gradient(circle at 50% 50%, #1e1b4b 0%, #020617 70%)" }}>
      <div style={{ textAlign: "center", paddingTop: 110 }}>
        <div style={{ fontSize: 96, fontWeight: 900, color: "white" }}>{card.name}</div>
        <div style={{ fontSize: 44, color: "#94a3b8" }}>{card.games} game · thắng {card.winRate}%</div>
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "40px 0 120px" }}>
        <Ring start={40} value={card.praise.value} color="#22d3ee" label={card.praise.label} games={card.praise.games} />
        <div style={{ height: 6, margin: "0 80px", background: "linear-gradient(90deg, #22d3ee, #f43f5e)", position: "relative" }}>
          <Img src={staticFile("icon.png")} style={{ position: "absolute", left: "50%", top: "50%", width: 150, height: 150, borderRadius: 75, border: "6px solid white", transform: `translate(-50%, -50%) scale(${badge})` }} />
        </div>
        <Ring start={130} value={card.tease.value} color="#f43f5e" label={card.tease.label} games={card.tease.games} />
      </div>
      <div style={{ position: "absolute", bottom: 70, width: "100%", textAlign: "center", fontSize: 60, fontWeight: 800, color: "#fbbf24", opacity: verdict }}>
        −27% khi có anh em
      </div>
    </AbsoluteFill>
  );
};
