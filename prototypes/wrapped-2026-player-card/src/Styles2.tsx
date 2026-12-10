// PROTOTYPE, throwaway (issue #7), round 2: the user kept 01 Hextech, 02 Fighting game, 04 Magazine and
// 09 Riso, and pointed at Spotify Wrapped 2025 (newsroom.spotify.com, 2025-12-03). Spotify's language:
// off-white paper vs near-black panels, one loud accent per screen, wide heavy display type, small boxed
// labels, big numbers with arrows, hand-drawn scribbles and stars, op-art stripes, dot grids, polaroids,
// black name tags, fader sliders, laurel wreaths, "01/13" pagination.
import { loadFont as anton } from "@remotion/google-fonts/Anton";
import { loadFont as barlow } from "@remotion/google-fonts/BarlowCondensed";
import { loadFont as hand } from "@remotion/google-fonts/PatrickHand";
import { loadFont as hanken } from "@remotion/google-fonts/HankenGrotesk";
import { loadFont as playfair } from "@remotion/google-fonts/PlayfairDisplay";
import { loadFont as saira } from "@remotion/google-fonts/SairaCondensed";
import { loadFont as spaceMono } from "@remotion/google-fonts/SpaceMono";
import { loadFont as spectral } from "@remotion/google-fonts/Spectral";
import { loadFont as unbounded } from "@remotion/google-fonts/Unbounded";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { card } from "./data";

const s = { subsets: ["vietnamese", "latin"] as ("vietnamese" | "latin")[] };
export const F = {
  wide: unbounded("normal", { ...s, weights: ["600", "800", "900"] }).fontFamily,
  body: hanken("normal", { ...s, weights: ["500", "700", "800"] }).fontFamily,
  anton: anton("normal", s).fontFamily,
  barlow: barlow("normal", { ...s, weights: ["600", "800"] }).fontFamily,
  hand: hand("normal", s).fontFamily,
  serif: playfair("normal", { ...s, weights: ["700", "900"] }).fontFamily,
  serifI: playfair("italic", { ...s, weights: ["700"] }).fontFamily,
  saira: saira("normal", { ...s, weights: ["800", "900"] }).fontFamily,
  mono: spaceMono("normal", { ...s, weights: ["400", "700"] }).fontFamily,
  spectral: spectral("normal", { ...s, weights: ["800"] }).fontFamily,
};
const splash = staticFile("splash.jpg");
const icon = staticFile("icon.png");
const { name, champion, praise, tease, games, winRate } = card;
export const PAPER = "#ecebe4";
export const INK = "#1c1c1c";
const grain =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.35 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

// --- shared Spotify-ish motifs -------------------------------------------------------------------------
const Scribble = ({ d, color = INK, w = 5 }: { d: string; color?: string; w?: number }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><path d={d} stroke={color} strokeWidth={w} fill="none" strokeLinecap="round" /></svg>
);
const Star = ({ x, y, size = 90, color = INK, r = 0 }: { x: number; y: number; size?: number; color?: string; r?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ position: "absolute", left: x, top: y, transform: `rotate(${r}deg)` }}>
    <path d="M50 4 L58 40 L96 42 L64 60 L76 96 L50 72 L22 96 L36 60 L4 42 L42 40 Z" stroke={color} strokeWidth={5} fill="none" strokeLinejoin="round" />
  </svg>
);
const Tag = ({ children, bg = INK, fg = "#fff", style }: { children: React.ReactNode; bg?: string; fg?: string; style?: React.CSSProperties }) => (
  <span style={{ display: "inline-block", background: bg, color: fg, fontFamily: F.wide, fontWeight: 800, padding: "6px 20px", ...style }}>{children}</span>
);
const Dots = ({ color, cols, rows, size = 34, gap = 14, style }: { color: string; cols: number; rows: number; size?: number; gap?: number; style?: React.CSSProperties }) => (
  <div style={{ position: "absolute", display: "grid", gridTemplateColumns: `repeat(${cols}, ${size}px)`, gap, ...style }}>
    {Array.from({ length: cols * rows }, (_, i) => <div key={i} style={{ width: size, height: size, borderRadius: size, background: color }} />)}
  </div>
);
const Rings = ({ x, y, r, color = INK, bg = PAPER, n = 9 }: { x: number; y: number; r: number; color?: string; bg?: string; n?: number }) => (
  <div style={{ position: "absolute", left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: r, background: `repeating-radial-gradient(circle, ${color} 0 ${r / n / 2}px, ${bg} ${r / n / 2}px ${r / n}px)` }} />
);
const Chrome = ({ page }: { page: string }) => (
  <>
    <div style={{ position: "absolute", top: 50, left: 50, border: `3px solid currentColor`, padding: "4px 16px", fontFamily: F.body, fontWeight: 800, fontSize: 28 }}>◉ Rift Wrapped</div>
    <div style={{ position: "absolute", bottom: 60, left: 0, right: 0, textAlign: "center", fontFamily: F.body, fontWeight: 700, fontSize: 30 }}>{page}</div>
  </>
);
const Fader = ({ label, value, color, x }: { label: string; value: number; color: string; x: number }) => (
  <div style={{ position: "absolute", left: x, top: 1080, width: 200, height: 640, display: "flex", flexDirection: "column", alignItems: "center" }}>
    <div style={{ position: "relative", width: 16, flex: 1, background: "#555", borderRadius: 8 }}>
      <div style={{ position: "absolute", bottom: 0, width: 16, height: `${value}%`, background: color, borderRadius: 8 }} />
      <div style={{ position: "absolute", left: -52, bottom: `calc(${value}% - 40px)`, width: 120, height: 80, borderRadius: 14, background: "#f4f4f4", border: `4px solid ${INK}`, display: "flex", flexDirection: "column", justifyContent: "center", gap: 8, padding: "0 22px" }}>
        <div style={{ height: 4, background: INK }} /><div style={{ height: 4, background: INK }} />
      </div>
    </div>
    <div style={{ marginTop: 26, fontFamily: F.body, fontWeight: 800, fontSize: 32, color: "#ddd", textAlign: "center" }}>{label}</div>
  </div>
);

/* DROPPED by the user. R2-01 Spotify · Faders: light top with the big arrowed number, dark mixing-desk bottom. */
export const R01 = () => (
  <AbsoluteFill style={{ background: PAPER, color: INK }}>
    <Chrome page="03 / 13" />
    <div style={{ position: "absolute", top: 260, left: 0, right: 0, textAlign: "center", fontFamily: F.body, fontWeight: 700, fontSize: 44 }}>Khi chơi một mình, {name}</div>
    <div style={{ position: "absolute", top: 330, left: 0, right: 0, textAlign: "center", fontFamily: F.wide, fontWeight: 900, fontSize: 210, color: "#2fb84c", letterSpacing: -6 }}>↑{praise.value}%</div>
    <div style={{ position: "absolute", top: 600, left: 0, right: 0, textAlign: "center", fontFamily: F.body, fontWeight: 700, fontSize: 40, color: "#777" }}>
      <span style={{ color: INK, borderBottom: `4px solid ${INK}` }}>Một mình</span>   ·   Duo   ·   <span>Với anh em</span>
    </div>
    <div style={{ position: "absolute", top: 760, left: 0, right: 0, bottom: 0, background: INK }}>
      <div style={{ position: "absolute", top: 60, left: -160, width: 420, height: 420, borderRadius: 210, background: PAPER }} />
    </div>
    <Fader label="MỘT MÌNH" value={praise.value} color="#2fb84c" x={300} />
    <Fader label="ANH EM" value={tease.value} color="#ff4632" x={540} />
    <Fader label="TỔNG" value={winRate} color="#f9d71c" x={780} />
  </AbsoluteFill>
);

/* R2-02 Spotify · Polaroid: dark screen, stacked polaroids, lilac dot grid, "NOT FAIR"-style tag, wide title. */
export const R02 = () => (
  <AbsoluteFill style={{ background: INK, color: "#fff" }}>
    <Chrome page="07 / 13" />
    <Dots color="#9b8cff" cols={6} rows={5} style={{ top: 120, right: 40 }} />
    <Scribble d="M 40 520 C 300 300, 500 900, 820 560 S 1100 900, 980 1200" color="#fff" w={4} />
    <div style={{ position: "absolute", top: 330, left: 170, width: 700, transform: "rotate(-9deg)", background: "#fafafa", padding: "22px 22px 90px", boxShadow: "0 30px 60px rgba(0,0,0,0.5)" }}>
      <Img src={splash} style={{ width: "100%", height: 560, objectFit: "cover", objectPosition: "40% 30%", filter: "grayscale(1) contrast(1.2)" }} />
    </div>
    <div style={{ position: "absolute", top: 380, left: 240, width: 700, transform: "rotate(5deg)", background: "#fafafa", padding: "22px 22px 90px", boxShadow: "0 30px 60px rgba(0,0,0,0.5)" }}>
      <Img src={splash} style={{ width: "100%", height: 560, objectFit: "cover", objectPosition: "45% 8%" }} />
      <Tag style={{ position: "absolute", bottom: 20, right: 30, fontSize: 40, transform: "rotate(-4deg)" }}>AI GÁNH AI?</Tag>
    </div>
    <div style={{ position: "absolute", top: 1240, left: 60, right: 60, textAlign: "center", fontFamily: F.wide, fontWeight: 900, fontSize: 110, color: "#9b8cff", lineHeight: 1.05 }}>Sát thủ<br />cô độc</div>
    <div style={{ position: "absolute", top: 1530, left: 90, right: 90, textAlign: "center", fontFamily: F.body, fontWeight: 700, fontSize: 44, lineHeight: 1.3 }}>
      Thắng {praise.value}% khi đi một mình. Chỉ {tease.value}% khi có anh em.
    </div>
  </AbsoluteFill>
);

/* R2-03 Spotify · Award: op-art rings, laurel wreath, the honour in a lilac disc. */
export const R03 = () => (
  <AbsoluteFill style={{ background: PAPER, color: INK, overflow: "hidden" }}>
    <Rings x={540} y={980} r={1150} n={14} />
    <Chrome page="12 / 13" />
    <Star x={300} y={250} size={110} r={-10} /><Star x={500} y={190} size={120} /><Star x={710} y={250} size={110} r={12} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      {Array.from({ length: 11 }, (_, i) => {
        const a = (200 + i * 14) * (Math.PI / 180);
        const b = (-20 - i * 14) * (Math.PI / 180);
        return (
          <g key={i} fill="none" stroke={INK} strokeWidth={5}>
            <ellipse cx={540 + Math.cos(a) * 440} cy={980 - Math.sin(a) * 440} rx={22} ry={46} transform={`rotate(${-i * 14 + 20} ${540 + Math.cos(a) * 440} ${980 - Math.sin(a) * 440})`} />
            <ellipse cx={540 + Math.cos(b) * 440} cy={980 - Math.sin(b) * 440} rx={22} ry={46} transform={`rotate(${i * 14 - 20} ${540 + Math.cos(b) * 440} ${980 - Math.sin(b) * 440})`} />
          </g>
        );
      })}
    </svg>
    <div style={{ position: "absolute", left: 160, top: 600, width: 760, height: 760, borderRadius: 380, background: "#9b8cff", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
      <Img src={icon} style={{ width: 160, height: 160, borderRadius: 80, border: `6px solid ${INK}` }} />
      <div style={{ fontFamily: F.wide, fontWeight: 900, fontSize: 76, lineHeight: 1.05, marginTop: 24 }}>Sói đơn độc<br />2026</div>
      <div style={{ fontFamily: F.body, fontWeight: 700, fontSize: 38, marginTop: 20, maxWidth: 560 }}>{praise.value}% thắng khi solo, cao nhất cả nhóm</div>
    </div>
    <div style={{ position: "absolute", top: 1480, left: 0, right: 0, textAlign: "center" }}><Tag style={{ fontSize: 60 }}>{name}</Tag></div>
  </AbsoluteFill>
);

/* R2-04 Spotify × Magazine: the artist summary card: framed photo in a dot border, vertical year, stat grid. */
export const R04 = () => (
  <AbsoluteFill style={{ background: INK, color: "#fff" }}>
    <Chrome page="13 / 13" />
    <div style={{ position: "absolute", top: 150, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 16 }}>
      {["#ff4632", "#9b8cff", "#f9d71c", "#2fb84c"].map((c) => <div key={c} style={{ width: 36, height: 36, background: c }} />)}
    </div>
    <div style={{ position: "absolute", top: 230, left: 90, right: 90, height: 1030, background: PAPER, padding: 40 }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: `radial-gradient(${INK} 22px, transparent 23px)`, backgroundSize: "70px 70px" }} />
      <div style={{ position: "absolute", left: 10, top: 90, fontFamily: F.wide, fontWeight: 900, fontSize: 150, color: "#ff4632", writingMode: "vertical-rl", transform: "rotate(180deg)", lineHeight: 1 }}>2026</div>
      <Img src={splash} style={{ position: "absolute", left: 190, top: 100, width: 640, height: 700, objectFit: "cover", objectPosition: "42% 10%", border: `8px solid ${PAPER}` }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 830, textAlign: "center" }}><Tag style={{ fontSize: 58 }}>{name}</Tag></div>
    </div>
    <div style={{ position: "absolute", top: 1320, left: 110, right: 110, display: "grid", gridTemplateColumns: "1fr 1fr", rowGap: 36, fontFamily: F.body }}>
      {[["Trận", games], ["Tỷ lệ thắng", `${winRate}%`], ["Một mình", `${praise.value}%`], ["Với anh em", `${tease.value}%`]].map(([l, v]) => (
        <div key={l as string}><div style={{ fontWeight: 500, fontSize: 34, color: "#aaa" }}>{l}</div><div style={{ fontFamily: F.wide, fontWeight: 800, fontSize: 76 }}>{v}</div></div>
      ))}
    </div>
    <div style={{ position: "absolute", bottom: 130, left: 0, right: 0, textAlign: "center" }}><span style={{ background: "#fff", color: INK, borderRadius: 40, padding: "12px 46px", fontFamily: F.body, fontWeight: 800, fontSize: 36 }}>Chia sẻ</span></div>
  </AbsoluteFill>
);

/* R2-05 Spotify × Fighting game: split diagonal paper/ink, VS, accent red-orange, wide type. */
export const R05 = () => (
  <AbsoluteFill style={{ background: PAPER, overflow: "hidden" }}>
    <div style={{ position: "absolute", inset: 0, background: INK, clipPath: "polygon(0 58%, 100% 42%, 100% 100%, 0 100%)" }} />
    <Img src={splash} style={{ position: "absolute", top: 120, left: 0, width: "100%", height: 900, objectFit: "cover", objectPosition: "45% 8%", clipPath: "polygon(8% 4%, 92% 0, 92% 74%, 8% 92%)", filter: "contrast(1.1)" }} />
    <div style={{ position: "absolute", top: 60, left: 60, color: INK, fontFamily: F.body, fontWeight: 800, fontSize: 30, border: `3px solid ${INK}`, padding: "4px 16px" }}>◉ Rift Wrapped</div>
    <div style={{ position: "absolute", top: 860, left: 0, right: 0, textAlign: "center" }}><Tag bg="#ff4632" style={{ fontSize: 70, transform: "rotate(-6deg)" }}>{name}</Tag></div>
    <div style={{ position: "absolute", top: 1180, left: 70, right: 70, display: "flex", alignItems: "center", justifyContent: "space-between", color: "#fff" }}>
      <div><div style={{ fontFamily: F.wide, fontWeight: 900, fontSize: 170, color: "#2fb84c", lineHeight: 1 }}>{praise.value}</div><div style={{ fontFamily: F.body, fontWeight: 800, fontSize: 40 }}>MỘT MÌNH</div></div>
      <div style={{ fontFamily: F.wide, fontWeight: 900, fontSize: 90, color: "#f9d71c", transform: "rotate(-8deg)" }}>VS</div>
      <div style={{ textAlign: "right" }}><div style={{ fontFamily: F.wide, fontWeight: 900, fontSize: 170, color: "#ff4632", lineHeight: 1 }}>{tease.value}</div><div style={{ fontFamily: F.body, fontWeight: 800, fontSize: 40 }}>ANH EM</div></div>
    </div>
    <Scribble d="M 80 1560 C 300 1460, 420 1700, 640 1580 S 980 1500, 1000 1700" color="#fff" w={5} />
    <div style={{ position: "absolute", bottom: 90, left: 0, right: 0, textAlign: "center", color: "#fff", fontFamily: F.body, fontWeight: 700, fontSize: 40 }}>Hiệp này: một mình thắng.</div>
  </AbsoluteFill>
);

/* R2-06 Spotify × Riso: two inks on paper, halftone photo, scribbles, stars, wide type. */
export const R06 = () => (
  <AbsoluteFill style={{ background: "#f3eee2", overflow: "hidden" }}>
    <div style={{ position: "absolute", top: 220, left: 110, width: 860, height: 820, mixBlendMode: "multiply" }}>
      <Img src={splash} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "45% 10%", filter: "grayscale(1) contrast(1.7) sepia(1) hue-rotate(-35deg) saturate(5)", mixBlendMode: "multiply" }} />
      <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(#3255a4 3px, transparent 3.5px)", backgroundSize: "11px 11px", mixBlendMode: "multiply", transform: "translate(10px, 8px)", opacity: 0.8 }} />
    </div>
    <Star x={60} y={140} size={140} color="#3255a4" r={-12} />
    <Scribble d="M 60 1150 C 260 980, 520 1280, 760 1090 S 1080 1250, 1040 1400" color="#ff5470" w={6} />
    <div style={{ position: "absolute", top: 60, right: 60, fontFamily: F.mono, fontSize: 28, color: "#3255a4" }}>RIFT WRAPPED · 2026</div>
    <div style={{ position: "absolute", top: 1100, left: 60, right: 60, fontFamily: F.wide, fontWeight: 900, fontSize: 250, lineHeight: 0.9, color: "#ff5470", mixBlendMode: "multiply" }}>{praise.value}%</div>
    <div style={{ position: "absolute", top: 1330, left: 60, right: 60, fontFamily: F.wide, fontWeight: 900, fontSize: 80, lineHeight: 1, color: "#3255a4", mixBlendMode: "multiply" }}>khi không ai đi cùng</div>
    <div style={{ position: "absolute", bottom: 120, left: 60, right: 60, fontFamily: F.mono, fontSize: 36, color: "#3255a4", lineHeight: 1.4 }}>{name.toUpperCase()}<br />{tease.value}% khi có anh em. Hmm.</div>
    <AbsoluteFill style={{ backgroundImage: grain, mixBlendMode: "multiply", opacity: 0.55 }} />
  </AbsoluteFill>
);

/* R2-07 Hextech refined: client lobby, full art, gold filigree corners, stat rows like a champion page. */
export const R07 = () => {
  const corner = (r: number, pos: React.CSSProperties) => (
    <svg width={90} height={90} viewBox="0 0 90 90" style={{ position: "absolute", transform: `rotate(${r}deg)`, ...pos }}><path d="M4 86 V4 H86 M18 86 V18 H86" stroke="#c8aa6e" strokeWidth={4} fill="none" /></svg>
  );
  return (
    <AbsoluteFill style={{ background: "#010a13", color: "#f0e6d2", fontFamily: F.barlow }}>
      <Img src={splash} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "44% 0%" }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(1,10,19,0.3) 0%, rgba(1,10,19,0) 25%, rgba(1,10,19,0.6) 50%, #010a13 68%)" }} />
      <div style={{ position: "absolute", top: 1000, left: 60, right: 60 }}>
        <div style={{ fontSize: 40, letterSpacing: 10, color: "#c8aa6e", fontWeight: 600 }}>TỔNG KẾT MÙA 2026</div>
        <div style={{ fontFamily: F.spectral, fontWeight: 800, fontSize: 120, textTransform: "uppercase", lineHeight: 1 }}>{name}</div>
        <div style={{ fontSize: 44, color: "#a09b8c", letterSpacing: 4 }}>ĐƯỜNG GIỮA · {champion.name.toUpperCase()} · {champion.games} TRẬN</div>
      </div>
      <div style={{ position: "absolute", top: 1330, left: 60, right: 60, border: "2px solid #785a28", background: "rgba(1,10,19,0.75)", padding: "20px 40px" }}>
        {corner(0, { top: -8, left: -8 })}{corner(90, { top: -8, right: -8 })}{corner(270, { bottom: -8, left: -8 })}{corner(180, { bottom: -8, right: -8 })}
        {[["Một mình", praise.value, praise.games, "#0ac8b9"], ["Với anh em", tease.value, tease.games, "#e84057"]].map(([l, v, g, c]: any) => (
          <div key={l} style={{ display: "flex", alignItems: "center", padding: "22px 0", borderBottom: l === "Một mình" ? "1px solid #3c3c41" : "none" }}>
            <div style={{ flex: 1 }}><div style={{ fontSize: 52, fontWeight: 800, textTransform: "uppercase" }}>{l}</div><div style={{ fontSize: 34, color: "#a09b8c" }}>{g} trận</div></div>
            <div style={{ width: 300, height: 14, background: "#1e2328", marginRight: 30 }}><div style={{ width: `${v}%`, height: "100%", background: c }} /></div>
            <div style={{ fontFamily: F.spectral, fontWeight: 800, fontSize: 110, color: c, width: 230, textAlign: "right" }}>{v}%</div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

/* R2-08 Fighting game refined: real fighting HUD: two health bars, timer, ROUND callout, character name plate. */
export const R08 = () => (
  <AbsoluteFill style={{ background: "#0b0b12", fontFamily: F.saira, overflow: "hidden" }}>
    <Img src={splash} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "44% 0%" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.9) 80%)" }} />
    <div style={{ position: "absolute", top: 70, left: 30, right: 30, display: "flex", alignItems: "center", gap: 16 }}>
      {[[praise, "#00e5ff", "MỘT MÌNH", false], [tease, "#ff2d55", "ANH EM", true]].map(([x, c, l, flip]: any, i) => (
        <div key={i} style={{ flex: 1, order: i === 0 ? 0 : 2, textAlign: flip ? "right" : "left" }}>
          <div style={{ height: 54, background: "#300", border: "5px solid #fff", transform: `skewX(${flip ? 20 : -20}deg)`, display: "flex", justifyContent: flip ? "flex-end" : "flex-start" }}>
            <div style={{ width: `${x.value}%`, background: `linear-gradient(180deg, #fff 0%, ${c} 40%)` }} />
          </div>
          <div style={{ fontStyle: "italic", fontWeight: 900, fontSize: 54, color: "#fff", marginTop: 6 }}>{l} {x.value}%</div>
        </div>
      ))}
      <div style={{ order: 1, width: 130, height: 130, background: "#111", border: "5px solid #ffd400", color: "#ffd400", fontWeight: 900, fontSize: 84, display: "flex", alignItems: "center", justifyContent: "center" }}>26</div>
    </div>
    <div style={{ position: "absolute", top: 760, left: 0, right: 0, textAlign: "center", fontStyle: "italic", fontWeight: 900, fontSize: 200, color: "#ffd400", textShadow: "10px 10px 0 #c1121f", transform: "skewX(-8deg)" }}>ROUND 2</div>
    <div style={{ position: "absolute", bottom: 300, left: 50, fontStyle: "italic", fontWeight: 900, fontSize: 140, color: "#fff", lineHeight: 0.9, textTransform: "uppercase", transform: "skewX(-10deg)" }}>{name}</div>
    <div style={{ position: "absolute", bottom: 200, left: 60, fontStyle: "italic", fontWeight: 800, fontSize: 48, color: "#ffd400", transform: "skewX(-10deg)" }}>{champion.name.toUpperCase()} · {games} TRẬN</div>
    <div style={{ position: "absolute", bottom: 90, left: 60, right: 60, fontFamily: F.body, fontWeight: 700, fontSize: 38, color: "#ddd" }}>Vào trận cùng anh em, thanh máu tụt còn {tease.value}%.</div>
  </AbsoluteFill>
);

/* R2-09 Magazine refined: cleaner cover: masthead behind the head, barcode, three cover lines. */
export const R09 = () => (
  <AbsoluteFill style={{ background: "#000", color: "#fff" }}>
    <div style={{ position: "absolute", top: 20, left: 0, right: 0, textAlign: "center", fontFamily: F.serif, fontWeight: 900, fontSize: 300, color: "#e10600", letterSpacing: -10, lineHeight: 1 }}>RIFT</div>
    <Img src={splash} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "42% 0%", maskImage: "linear-gradient(180deg, transparent 0%, black 14%)", WebkitMaskImage: "linear-gradient(180deg, transparent 0%, black 14%)" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0) 50%, rgba(0,0,0,0.85))" }} />
    <div style={{ position: "absolute", top: 330, left: 60, fontFamily: F.body, fontWeight: 800, fontSize: 28, letterSpacing: 6 }}>TỔNG KẾT 2026 · SỐ ĐẶC BIỆT</div>
    <div style={{ position: "absolute", top: 520, left: 60, width: 330, fontFamily: F.body, fontWeight: 700, fontSize: 36, lineHeight: 1.2 }}>
      <div style={{ fontFamily: F.serif, fontWeight: 900, fontSize: 110, color: "#ffd166" }}>{praise.games}</div>trận solo, không cần ai.
    </div>
    <div style={{ position: "absolute", bottom: 120, left: 60, right: 60 }}>
      <div style={{ fontFamily: F.serifI, fontWeight: 700, fontSize: 56, color: "#ffd166" }}>Phỏng vấn độc quyền</div>
      <div style={{ fontFamily: F.serif, fontWeight: 900, fontSize: 124, lineHeight: 0.95 }}>{name}</div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginTop: 26 }}>
        <div style={{ fontFamily: F.body, fontWeight: 700, fontSize: 40, maxWidth: 680 }}><b style={{ color: "#e10600" }}>{praise.value}%</b> một mình. <b style={{ color: "#e10600" }}>{tease.value}%</b> với anh em. "Không bình luận."</div>
        <div style={{ background: "#fff", padding: "12px 14px 6px", display: "flex", gap: 3, alignItems: "flex-end" }}>
          {Array.from({ length: 26 }, (_, i) => <div key={i} style={{ width: [3, 6, 2, 4][i % 4], height: 90, background: "#000" }} />)}
        </div>
      </div>
    </div>
  </AbsoluteFill>
);

/* R2-10 Riso refined: gig-poster layout, huge vertical name, two inks, halftone, misregistration. */
export const R10 = () => (
  <AbsoluteFill style={{ background: "#f5efe1", overflow: "hidden" }}>
    <div style={{ position: "absolute", top: 0, left: 0, width: 330, height: 1920, background: "#ff48b0", mixBlendMode: "multiply" }} />
    <div style={{ position: "absolute", top: 60, left: 40, fontFamily: F.anton, fontSize: 210, lineHeight: 0.85, color: "#0078bf", writingMode: "vertical-rl", mixBlendMode: "multiply", textTransform: "uppercase" }}>{name}</div>
    <div style={{ position: "absolute", top: 120, left: 380, width: 640, height: 900, mixBlendMode: "multiply" }}>
      <Img src={splash} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "42% 8%", filter: "grayscale(1) contrast(1.8) sepia(1) hue-rotate(160deg) saturate(4)", mixBlendMode: "multiply" }} />
      <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(#ff48b0 3px, transparent 3.5px)", backgroundSize: "10px 10px", mixBlendMode: "multiply", transform: "translate(12px, 9px)", opacity: 0.7 }} />
    </div>
    <div style={{ position: "absolute", top: 1060, left: 380, fontFamily: F.anton, fontSize: 300, lineHeight: 0.85, color: "#0078bf", mixBlendMode: "multiply" }}>{praise.value}%</div>
    <div style={{ position: "absolute", top: 1330, left: 390, fontFamily: F.mono, fontWeight: 700, fontSize: 40, color: "#0078bf" }}>MỘT MÌNH / {praise.games} TRẬN</div>
    <div style={{ position: "absolute", top: 1430, left: 380, fontFamily: F.anton, fontSize: 300, lineHeight: 0.85, color: "#ff48b0", mixBlendMode: "multiply" }}>{tease.value}%</div>
    <div style={{ position: "absolute", top: 1700, left: 390, fontFamily: F.mono, fontWeight: 700, fontSize: 40, color: "#ff48b0" }}>ANH EM / {tease.games} TRẬN</div>
    <AbsoluteFill style={{ backgroundImage: grain, mixBlendMode: "multiply", opacity: 0.6 }} />
  </AbsoluteFill>
);

export const ROUND2 = [R01, R02, R03, R04, R05, R06, R07, R08, R09, R10];
