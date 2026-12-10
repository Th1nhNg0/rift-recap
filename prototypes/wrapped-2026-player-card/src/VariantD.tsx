// PROTOTYPE iteration D "Stories" (issue #7): the structure of chess.com's Year in Chess, with League assets.
// What it borrows: a stories progress bar and avatar header; one stat per beat; a giant rounded numeral in
// the beat's accent colour that reveals digit by digit; a bold white headline and a short cheeky subtitle with
// highlighted words; a chunky illustration in the lower half (here a stack of champion tiles); a dark
// background tinted per beat with soft diagonal light beams and drifting confetti squares; stat rows.
import { loadFont } from "@remotion/google-fonts/Montserrat";
import { AbsoluteFill, Img, interpolate, interpolateColors, random, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { card } from "./data";

const { fontFamily } = loadFont("normal", { weights: ["600", "800", "900"], subsets: ["vietnamese", "latin"] });

const alpha = (c: string, pct: number) => `color-mix(in srgb, ${c} ${pct}%, transparent)`;

const BEATS = [
  { from: 0, to: 100, accent: "#81b64c", bg: "#0e2a24" },
  { from: 100, to: 200, accent: "#2dd4bf", bg: "#0b2533" },
  { from: 200, to: 300, accent: "#ff6b4a", bg: "#3a0d0d" },
];

const ProgressBar = ({ frame }: { frame: number }) => (
  <div style={{ position: "absolute", top: 70, left: 60, right: 60 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 22 }}>
      <Img src={staticFile("icon.png")} style={{ width: 64, height: 64, borderRadius: 12 }} />
      <div style={{ fontSize: 34, fontWeight: 800, color: "white" }}>{card.name}</div>
      <div style={{ marginLeft: "auto", fontSize: 30, fontWeight: 800, color: "#ffffff88", letterSpacing: 4 }}>WRAPPED 2026</div>
    </div>
    <div style={{ display: "flex", gap: 10 }}>
      {BEATS.map((b, i) => (
        <div key={i} style={{ flex: 1, height: 8, borderRadius: 4, background: "#ffffff30", overflow: "hidden" }}>
          <div style={{ height: "100%", background: "white", width: `${interpolate(frame, [b.from, b.to], [0, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}%` }} />
        </div>
      ))}
    </div>
  </div>
);

/** Digits rise one after another, chess.com style, with a white flash that settles into the accent colour. */
const BigNumber = ({ text, accent, at }: { text: string; accent: string; at: number }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div style={{ display: "flex", justifyContent: "center", height: 330, overflow: "hidden" }}>
      {text.split("").map((ch, i) => {
        const s = spring({ frame: frame - at - i * 4, fps, config: { damping: 14, mass: 0.7 } });
        const c = interpolateColors(frame - at - i * 4, [0, 14], ["#ffffff", accent]);
        return (
          <span key={i} style={{ fontSize: 330, fontWeight: 900, lineHeight: 1, color: c, letterSpacing: -14, transform: `translateY(${(1 - s) * 340}px)`, display: "inline-block" }}>
            {ch}
          </span>
        );
      })}
    </div>
  );
};

const Beams = ({ frame, accent }: { frame: number; accent: string }) => (
  <AbsoluteFill style={{ overflow: "hidden" }}>
    {[0, 1, 2].map((i) => (
      <div key={i} style={{ position: "absolute", top: -400, left: 150 + i * 330 + Math.sin(frame / 50 + i) * 40, width: 170 + i * 50, height: 2800, background: `linear-gradient(180deg, ${alpha(accent, 0)}, ${alpha(accent, 14)} 40%, ${alpha(accent, 0)})`, transform: "rotate(28deg)" }} />
    ))}
  </AbsoluteFill>
);

const Confetti = ({ frame, accent }: { frame: number; accent: string }) => (
  <AbsoluteFill>
    {Array.from({ length: 16 }, (_, i) => {
      const x = random(`cx${i}`) * 1080;
      const y = (random(`cy${i}`) * 2000 + frame * (1.2 + random(`cv${i}`) * 2)) % 2000 - 60;
      const size = 22 + random(`cs${i}`) * 30;
      return <div key={i} style={{ position: "absolute", left: x, top: y, width: size, height: size * 0.7, borderRadius: 6, background: i % 3 ? alpha(accent, 40) : "#ffffff22", transform: `rotate(${frame * (2 + i % 4) + i * 40}deg)` }} />;
    })}
  </AbsoluteFill>
);

/** The chunky illustration: a fanned stack of champion tiles that pops in, sways, and cracks on the tease. */
const TileStack = ({ frame, at, crack }: { frame: number; at: number; crack?: boolean }) => {
  const { fps } = useVideoConfig();
  return (
    <div style={{ position: "absolute", bottom: 250, left: 0, right: 0, height: 560, display: "flex", justifyContent: "center" }}>
      {[2, 1, 0].map((i) => {
        const s = spring({ frame: frame - at - (2 - i) * 5, fps, config: { damping: 10 } });
        const sway = Math.sin((frame + i * 10) / 18) * 4;
        const quake = crack && frame > at + 25 ? Math.sin(frame * 3 + i) * 8 : 0;
        return (
          <div key={i} style={{ position: "absolute", width: 420, height: 420, borderRadius: 48, overflow: "hidden", border: "10px solid white", boxShadow: "0 30px 0 rgba(0,0,0,0.35)", transform: `translate(${(i - 1) * 150 + quake}px, ${(1 - s) * 700 + i * 30}px) rotate(${(i - 1) * 12 + sway}deg)`, filter: crack ? `grayscale(${i === 1 ? 0 : 0.8})` : "none" }}>
            <Img src={staticFile("icon.png")} style={{ width: "100%", height: "100%", objectFit: "cover", transform: "scale(1.12)" }} />
            {crack && i === 1 && frame > at + 25 && (
              <svg viewBox="0 0 100 100" style={{ position: "absolute", inset: 0 }}>
                <path d="M55 0 L48 30 L60 45 L42 70 L52 100" stroke="white" strokeWidth={3} fill="none" strokeDasharray={140} strokeDashoffset={interpolate(frame - at - 25, [0, 8], [140, 0], { extrapolateRight: "clamp" })} />
              </svg>
            )}
          </div>
        );
      })}
    </div>
  );
};

const Rows = ({ frame, at }: { frame: number; at: number }) => {
  const rows: [string, string][] = [["Trận", `${card.games}`], ["Tỷ lệ thắng", `${card.winRate}%`], [card.champion.name, `${card.champion.games}×`]];
  return (
    <div style={{ position: "absolute", bottom: 300, left: 90, right: 90, display: "flex", flexDirection: "column", gap: 22 }}>
      {rows.map(([k, v], i) => {
        const o = interpolate(frame - at - i * 6, [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        return (
          <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "34px 44px", borderRadius: 24, background: "#ffffff14", opacity: o, transform: `translateX(${(1 - o) * 80}px)` }}>
            <span style={{ fontSize: 52, fontWeight: 800, color: "white" }}>{k}</span>
            <span style={{ fontSize: 52, fontWeight: 800, color: BEATS[0].accent }}>{v}</span>
          </div>
        );
      })}
    </div>
  );
};

export const VariantD = () => {
  const frame = useCurrentFrame();
  const beat = BEATS.findIndex((b) => frame < b.to);
  const b = BEATS[beat === -1 ? 2 : beat];
  const bg = interpolateColors(frame, [95, 105, 195, 205], [BEATS[0].bg, BEATS[1].bg, BEATS[1].bg, BEATS[2].bg]);
  const accent = interpolateColors(frame, [95, 105, 195, 205], [BEATS[0].accent, BEATS[1].accent, BEATS[1].accent, BEATS[2].accent]);
  const local = frame - b.from;
  const fade = interpolate(local, [0, 8], [0, 1], { extrapolateRight: "clamp" });
  const text = { fontFamily, textAlign: "center" as const, color: "white" };
  return (
    <AbsoluteFill style={{ fontFamily, backgroundColor: bg, backgroundImage: `radial-gradient(circle at 50% 30%, ${alpha(accent, 28)} 0%, ${bg} 60%)` }}>
      <Beams frame={frame} accent={accent} />
      <Confetti frame={frame} accent={accent} />
      <ProgressBar frame={frame} />

      <div style={{ position: "absolute", top: 260, left: 60, right: 60, opacity: fade }}>
        {beat <= 0 && (
          <>
            <div style={{ ...text, fontSize: 104, fontWeight: 900, color: BEATS[0].accent, lineHeight: 1.05 }}>{card.champion.name}</div>
            <div style={{ ...text, fontSize: 64, fontWeight: 800, marginTop: 8 }}>là bạn đời năm 2026</div>
            <div style={{ ...text, fontSize: 40, fontWeight: 600, color: "#ffffffcc", marginTop: 22 }}>
              Đường giữa, <span style={{ color: BEATS[0].accent }}>{card.champion.games} game</span>. Chung thủy ghê.
            </div>
          </>
        )}
        {beat === 1 && (
          <>
            <BigNumber text={`${card.praise.value}%`} accent={BEATS[1].accent} at={BEATS[1].from + 4} />
            <div style={{ ...text, fontSize: 92, fontWeight: 900, lineHeight: 1.05 }}>thắng khi solo</div>
            <div style={{ ...text, fontSize: 40, fontWeight: 600, color: "#ffffffcc", marginTop: 22 }}>
              <span style={{ color: BEATS[1].accent }}>{card.praise.games} game</span> không có anh em nào.
              <br />Gánh team là chuyện nhỏ.
            </div>
          </>
        )}
        {beat === 2 || beat === -1 ? (
          <>
            <BigNumber text={`${card.tease.value}%`} accent={BEATS[2].accent} at={BEATS[2].from + 4} />
            <div style={{ ...text, fontSize: 92, fontWeight: 900, lineHeight: 1.05 }}>khi có anh em</div>
            <div style={{ ...text, fontSize: 40, fontWeight: 600, color: "#ffffffcc", marginTop: 22 }}>
              <span style={{ color: BEATS[2].accent }}>{card.tease.games} game</span> cùng team.
              <br />Ai mới là tạ đây?
            </div>
          </>
        ) : null}
      </div>

      {beat <= 0 && <Rows frame={frame} at={30} />}
      {beat === 1 && <TileStack frame={frame} at={BEATS[1].from + 10} />}
      {(beat === 2 || beat === -1) && <TileStack frame={frame} at={BEATS[2].from + 10} crack />}

      <div style={{ position: "absolute", bottom: 110, left: 90, right: 90, padding: "30px 0", borderRadius: 24, background: "#ffffff18", textAlign: "center", fontSize: 44, fontWeight: 800, color: "white" }}>
        #Wrapped2026
      </div>
    </AbsoluteFill>
  );
};
