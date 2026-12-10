// PROTOTYPE iteration E "Stop motion" (issue #7), after feedback on D3: "it repeats too much, should work like
// a super cool stop motion".
// - Everything moves on threes (a new pose every 3 frames = 10 poses a second), like objects moved by hand.
// - Paper collage: kraft-grain background, cut-out shapes with white edges and hard shadows, tape, a polaroid,
//   ransom-note letters, a rubber stamp, marker scribbles, handwriting.
// - No two beats share a move: beat 1 BUILDS the praise piece by piece; beat 2 DEFACES it (paper slid over,
//   stamp slammed, marker circle and a handwritten jab).
// - Once something lands it stays still: no idle loops, no boiling.
import { loadFont as anton } from "@remotion/google-fonts/Anton";
import { loadFont as bangers } from "@remotion/google-fonts/Bangers";
import { loadFont as blackOps } from "@remotion/google-fonts/BlackOpsOne";
import { loadFont as bungee } from "@remotion/google-fonts/Bungee";
import { loadFont as coiny } from "@remotion/google-fonts/Coiny";
import { loadFont as patrick } from "@remotion/google-fonts/PatrickHand";
import { AbsoluteFill, Img, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { card } from "./data";

const sub = { subsets: ["vietnamese", "latin"] as ("vietnamese" | "latin")[] };
const F = {
  anton: anton("normal", sub).fontFamily,
  bangers: bangers("normal", sub).fontFamily,
  stamp: blackOps("normal", sub).fontFamily,
  bungee: bungee("normal", sub).fontFamily,
  coiny: coiny("normal", sub).fontFamily,
  hand: patrick("normal", sub).fontFamily,
};

const STEP = 3;
/** The stop-motion clock: frames advance in steps of three. */
const useStep = () => Math.floor(useCurrentFrame() / STEP) * STEP;
const pose = (t: number, at: number, fps: number, damping = 13) => spring({ frame: Math.floor((t - at) / STEP) * STEP, fps, config: { damping, stiffness: 140 } });

const SHADOW = "8px 10px 0 rgba(0,0,0,0.45)";
const grain =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='400'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.35 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

const Paper = ({ color, style, children }: { color: string; style?: React.CSSProperties; children?: React.ReactNode }) => (
  <div style={{ position: "absolute", background: color, backgroundImage: grain, boxShadow: SHADOW, ...style }}>{children}</div>
);

const Tape = ({ x, y, r, at, t }: { x: number; y: number; r: number; at: number; t: number }) =>
  t >= at ? <div style={{ position: "absolute", left: x, top: y, width: 190, height: 56, background: "rgba(255,244,200,0.75)", transform: `rotate(${r}deg)`, boxShadow: "0 2px 0 rgba(0,0,0,0.15)" }} /> : null;

/** Ransom-note name: one letter appears per step, each on its own scrap with its own font and tilt. */
const Ransom = ({ text, t, at }: { text: string; t: number; at: number }) => {
  const fonts = [F.anton, F.bangers, F.stamp, F.anton, F.bangers];
  const papers = ["#fef3c7", "#111827", "#f43f5e", "#e0f2fe", "#facc15", "#ffffff"];
  const shown = Math.floor((t - at) / STEP);
  return (
    <div style={{ position: "absolute", top: 150, left: 50, right: 50, display: "flex", flexWrap: "nowrap", justifyContent: "center", gap: 6 }}>
      {text.split("").map((ch, i) => {
        if (ch === " ") return <div key={i} style={{ width: 22 }} />;
        if (i >= shown) return <div key={i} style={{ width: 70, height: 110 }} />;
        const bg = papers[Math.floor(random(`p${i}`) * papers.length)];
        const fg = bg === "#111827" || bg === "#f43f5e" ? "#ffffff" : "#111827";
        return (
          <div key={i} style={{ background: bg, backgroundImage: grain, color: fg, fontFamily: fonts[i % fonts.length], fontSize: 86, lineHeight: 1.2, padding: "2px 10px", transform: `rotate(${(random(`r${i}`) - 0.5) * 16}deg) translateY(${(random(`y${i}`) - 0.5) * 20}px)`, boxShadow: "5px 6px 0 rgba(0,0,0,0.4)" }}>
            {ch}
          </div>
        );
      })}
    </div>
  );
};

/** Handwriting: one character per step. */
const Hand = ({ text, t, at, color, size, style }: { text: string; t: number; at: number; color: string; size: number; style: React.CSSProperties }) => {
  const n = Math.max(0, Math.floor((t - at) / STEP) * 3);
  return <div style={{ position: "absolute", fontFamily: F.hand, fontSize: size, color, ...style }}>{text.slice(0, n)}</div>;
};

/** Marker stroke drawn in steps along an SVG path. */
const Marker = ({ d, t, at, length, color, width, steps = 8 }: { d: string; t: number; at: number; length: number; color: string; width: number; steps?: number }) => {
  const p = Math.min(1, Math.max(0, Math.floor((t - at) / STEP) / steps));
  return <path d={d} stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" fill="none" strokeDasharray={length} strokeDashoffset={length * (1 - p)} opacity={t >= at ? 0.92 : 0} />;
};

export const VariantE = () => {
  const t = useStep();
  const { fps } = useVideoConfig();
  const B2 = 135;

  // Beat 1: build.
  const polaroid = pose(t, 30, fps, 12);
  const digits = `${card.praise.value}%`.split("");
  const label1 = pose(t, 87, fps, 10);
  // Beat 2: deface.
  const sheet = pose(t, B2, fps, 18);
  const stamp = t >= B2 + 21;
  const stampScale = t < B2 + 24 ? 1.5 : 1;
  const label2 = pose(t, B2 + 42, fps, 10);
  const minus = t >= B2 + 96;

  return (
    <AbsoluteFill style={{ background: "#1e2b47", backgroundImage: grain, overflow: "hidden" }}>
      {/* corner scraps that set the table before anything happens */}
      <Paper color="#facc15" style={{ top: 50, left: 40, padding: "10px 26px", transform: "rotate(-4deg)", fontFamily: F.bungee, fontSize: 40, color: "#111827" }}>WRAPPED 2026</Paper>
      <Tape x={330} y={40} r={25} at={0} t={t} />

      <Ransom text={card.name} t={t} at={3} />

      {/* polaroid drops in from above and gets taped down */}
      <div style={{ position: "absolute", top: 330, left: 120, width: 840, transform: `translateY(${(1 - polaroid) * -1300}px) rotate(${-5 + (1 - polaroid) * 25}deg)` }}>
        <div style={{ background: "#fafafa", backgroundImage: grain, padding: "26px 26px 90px", boxShadow: SHADOW }}>
          <Img src={staticFile("splash.jpg")} style={{ width: "100%", height: 470, objectFit: "cover", objectPosition: "45% 15%", filter: t >= B2 + 66 ? "grayscale(0.85) contrast(1.1)" : "saturate(1.1)" }} />
          <div style={{ fontFamily: F.hand, fontSize: 50, color: "#1f2937", marginTop: 12, textAlign: "center" }}>
            {card.champion.name} · {card.champion.games} game
          </div>
        </div>
        <Tape x={-40} y={-20} r={-35} at={48} t={t} />
        <Tape x={700} y={-10} r={30} at={54} t={t} />
      </div>

      {/* the praise number, one cut-out digit at a time */}
      <div style={{ position: "absolute", top: 1010, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 14 }}>
        {digits.map((d, i) => {
          const s = pose(t, 60 + i * 9, fps, 11);
          if (t < 60 + i * 9) return <div key={i} style={{ width: 230 }} />;
          return (
            <div key={i} style={{ background: i % 2 ? "#14b8a6" : "#5eead4", backgroundImage: grain, fontFamily: F.anton, fontSize: 330, lineHeight: 1, color: "#042f2e", padding: "6px 22px 18px", boxShadow: SHADOW, transform: `translateY(${(1 - s) * -500}px) rotate(${(random(`d${i}`) - 0.5) * 14}deg)` }}>
              {d}
            </div>
          );
        })}
      </div>
      {t >= 87 && (
        <Paper color="#ffffff" style={{ top: 1420, left: 170, padding: "8px 34px", transform: `rotate(2deg) scale(${1.4 - 0.4 * label1})`, fontFamily: F.bangers, fontSize: 86, letterSpacing: 2, color: "#0f766e" }}>
          {card.praise.label.toUpperCase()}
        </Paper>
      )}
      <Hand text={`${card.praise.games} game, không cần ai gánh`} t={t} at={93} color="#e2e8f0" size={58} style={{ top: 1560, left: 0, right: 0, textAlign: "center" }} />

      {/* beat 2: a red sheet is shoved over the praise */}
      {t >= B2 && (
        <Paper color="#dc2626" style={{ top: 975, left: -40, width: 1160, height: 1000, transform: `translateX(${(1 - sheet) * 1200}px) rotate(-2deg)` }} />
      )}
      {stamp && (
        <div style={{ position: "absolute", top: 1030, left: 0, right: 0, display: "flex", justifyContent: "center", transform: `rotate(-8deg) scale(${stampScale})` }}>
          <div style={{ fontFamily: F.stamp, fontSize: 340, lineHeight: 1, color: "#fff1f2", border: "16px solid #fff1f2", padding: "0 40px", WebkitMaskImage: grain.replace("0.35", "1.6"), maskImage: grain.replace("0.35", "1.6"), opacity: 0.95 }}>
            {card.tease.value}%
          </div>
        </div>
      )}
      {stamp && t < B2 + 30 &&
        Array.from({ length: 14 }, (_, i) => (
          <div key={i} style={{ position: "absolute", left: 540 + (random(`sx${i}`) - 0.5) * 900, top: 1200 + (random(`sy${i}`) - 0.5) * 500, width: 10 + random(`ss${i}`) * 24, height: 10 + random(`ss${i}`) * 24, borderRadius: 99, background: "#fff1f2" }} />
        ))}
      {t >= B2 + 42 && (
        <Paper color="#111827" style={{ top: 1440, left: 200, padding: "8px 34px", transform: `rotate(-3deg) scale(${1.4 - 0.4 * label2})`, fontFamily: F.bangers, fontSize: 86, letterSpacing: 2, color: "#ffffff" }}>
          {card.tease.label.toUpperCase()}
        </Paper>
      )}
      <Hand text={`${card.tease.games} game cùng team...`} t={t} at={B2 + 54} color="#fff1f2" size={58} style={{ top: 1590, left: 0, right: 0, textAlign: "center" }} />

      {/* marker: circle the champion, arrow, handwritten jab */}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <Marker d="M 560 380 C 900 360, 1010 560, 930 760 C 850 930, 300 960, 170 780 C 60 620, 200 400, 600 372" t={t} at={B2 + 66} length={2600} color="#ef4444" width={22} />
        <Marker d="M 870 1730 C 960 1640, 1000 1300, 960 1000" t={t} at={B2 + 96} length={800} color="#fde047" width={14} steps={4} />
        <Marker d="M 930 1040 L 960 990 L 1000 1045" t={t} at={B2 + 108} length={160} color="#fde047" width={14} steps={2} />
      </svg>
      <Hand text="Ai mới là tạ đây?" t={t} at={B2 + 96} color="#fde047" size={78} style={{ top: 1720, left: 140, transform: "rotate(-4deg)" }} />
      {minus && (
        <Paper color="#fde047" style={{ top: 1780, right: 60, padding: "4px 20px", transform: "rotate(6deg)", fontFamily: F.anton, fontSize: 64, color: "#7f1d1d" }}>−27%</Paper>
      )}
    </AbsoluteFill>
  );
};
