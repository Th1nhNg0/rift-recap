// PROTOTYPE, throwaway (issue #7), round 3: the user approved the Spotify Wrapped 2025 look (round-two 1–6).
// This tests motion on three templates in a row: Faders → Polaroid → Award. Rules from earlier feedback:
// one idea at a time, calm pace, things build then hold still (no idle jiggle), hand-drawn bits step on twos.
// Transitions are background-coloured shapes that cover the old screen, so the next one builds on a clean page.
import { AbsoluteFill, Easing, Img, interpolate, Sequence, spring, staticFile, useCurrentFrame } from "remotion";
import { card } from "./data";
import { F, INK, PAPER } from "./Styles2";

const splash = staticFile("splash.jpg");
const icon = staticFile("icon.png");
const { name, praise, tease, winRate } = card;
const LILAC = "#9b8cff";
const GREEN = "#2fb84c";
const RED = "#ff4632";
const YELLOW = "#f9d71c";

const sp = (f: number, d: number, damping = 14, stiffness = 170) => spring({ frame: f - d, fps: 30, config: { damping, stiffness } });
const twos = (f: number) => Math.floor(f / 2) * 2;
const ramp = (f: number, a: number, b: number, e = Easing.out(Easing.cubic)) =>
  interpolate(f, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: e });

const Draw = ({ d, p, color = INK, w = 5 }: { d: string; p: number; color?: string; w?: number }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: p > 0.01 ? 1 : 0 }}>
    <path d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} stroke={color} strokeWidth={w} fill="none" strokeLinecap="round" />
  </svg>
);
const Star = ({ x, y, size, k, r }: { x: number; y: number; size: number; k: number; r: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ position: "absolute", left: x, top: y, transform: `scale(${k}) rotate(${r - 40 * (1 - k)}deg)`, opacity: k > 0.01 ? 1 : 0 }}>
    <path d="M50 4 L58 40 L96 42 L64 60 L76 96 L50 72 L22 96 L36 60 L4 42 L42 40 Z" stroke={INK} strokeWidth={5} fill="none" strokeLinejoin="round" />
  </svg>
);
const Chrome = ({ page, pageColor }: { page: string; pageColor: string }) => (
  <>
    <div style={{ position: "absolute", top: 50, left: 50, border: "3px solid currentColor", padding: "4px 16px", fontFamily: F.body, fontWeight: 800, fontSize: 28 }}>◉ Rift Wrapped</div>
    <div style={{ position: "absolute", bottom: 60, left: 0, right: 0, textAlign: "center", fontFamily: F.body, fontWeight: 700, fontSize: 30, color: pageColor }}>{page}</div>
  </>
);
const rise = (k: number, px = 40): React.CSSProperties => ({ opacity: Math.min(1, k * 1.5), transform: `translateY(${(1 - k) * px}px)` });

/* 1. Faders: big number counts up, the dark desk slides in, faders rise one by one, then a dark iris closes. */
const Faders = () => {
  const f = useCurrentFrame();
  const head = sp(f, 4, 16, 140);
  const num = sp(f, 12, 11, 170);
  const count = Math.round(praise.value * ramp(f, 14, 46));
  const tabs = ramp(f, 34, 44);
  const under = ramp(f, 44, 54);
  const panel = sp(f, 50, 20, 120);
  const half = sp(f, 62, 13, 150);
  const iris = ramp(f, 134, 150, Easing.in(Easing.cubic)) * 1800;
  const fader = (label: string, value: number, color: string, x: number, d: number) => {
    const p = sp(f, d, 16, 110);
    return (
      <div style={{ position: "absolute", left: x, top: 1080, width: 200, height: 640, display: "flex", flexDirection: "column", alignItems: "center", opacity: ramp(f, d - 6, d) }}>
        <div style={{ position: "relative", width: 16, flex: 1, background: "#555", borderRadius: 8 }}>
          <div style={{ position: "absolute", bottom: 0, width: 16, height: `${value * p}%`, background: color, borderRadius: 8 }} />
          <div style={{ position: "absolute", left: -52, bottom: `calc(${value * p}% - 40px)`, width: 120, height: 80, borderRadius: 14, background: "#f4f4f4", border: `4px solid ${INK}`, display: "flex", flexDirection: "column", justifyContent: "center", gap: 8, padding: "0 22px", boxSizing: "border-box", opacity: Math.min(1, p * 4) }}>
            <div style={{ height: 4, background: INK }} /><div style={{ height: 4, background: INK }} />
          </div>
        </div>
        <div style={{ marginTop: 26, fontFamily: F.body, fontWeight: 800, fontSize: 32, color: "#ddd", textAlign: "center" }}>{label}</div>
        <div style={{ fontFamily: F.wide, fontWeight: 800, fontSize: 40, color, opacity: ramp(f, d + 22, d + 30) }}>{value}%</div>
      </div>
    );
  };
  return (
    <AbsoluteFill style={{ background: PAPER, color: INK }}>
      <Chrome page="03 / 13" pageColor="#bbb" />
      <div style={{ position: "absolute", top: 260, left: 0, right: 0, textAlign: "center", fontFamily: F.body, fontWeight: 700, fontSize: 44, ...rise(head) }}>Khi chơi một mình, {name}</div>
      <div style={{ position: "absolute", top: 330, left: 0, right: 0, textAlign: "center", fontFamily: F.wide, fontWeight: 900, fontSize: 210, color: GREEN, letterSpacing: -6, transform: `scale(${num})`, opacity: num > 0.01 ? 1 : 0 }}>↑{count}%</div>
      <div style={{ position: "absolute", top: 600, left: 0, right: 0, textAlign: "center", fontFamily: F.body, fontWeight: 700, fontSize: 40, color: "#777", opacity: tabs }}>
        <span style={{ position: "relative", color: INK }}>Một mình<span style={{ position: "absolute", left: 0, bottom: -8, height: 5, width: `${under * 100}%`, background: INK }} /></span>   ·   Duo   ·   Với anh em
      </div>
      <div style={{ position: "absolute", top: 760, left: 0, right: 0, bottom: 0, background: INK, transform: `translateY(${(1 - panel) * 1200}px)` }}>
        <div style={{ position: "absolute", top: 60, left: -160, width: 420, height: 420, borderRadius: 210, background: PAPER, transform: `scale(${half})` }} />
      </div>
      {fader("MỘT MÌNH", praise.value, GREEN, 300, 70)}
      {fader("ANH EM", tease.value, RED, 540, 82)}
      {fader("TỔNG", winRate, YELLOW, 780, 94)}
      <div style={{ position: "absolute", left: 540 - iris, top: 420 - iris, width: 2 * iris, height: 2 * iris, borderRadius: iris, background: INK }} />
    </AbsoluteFill>
  );
};

/* 2. Polaroid: dot grid pops in on twos, scribble draws itself, two polaroids drop, the tag stamps, title words land. */
const Polaroid = () => {
  const f = useCurrentFrame();
  const ft = twos(f);
  const p1 = sp(f, 14, 13, 110);
  const p2 = sp(f, 24, 13, 110);
  const tag = sp(f, 42, 10, 260);
  const w1 = sp(f, 54, 15, 160);
  const w2 = sp(f, 62, 15, 160);
  const body = ramp(f, 76, 90);
  const polaroid = (k: number, top: number, left: number, r0: number, r: number, pos: string, color: boolean, children?: React.ReactNode) => (
    <div style={{ position: "absolute", top: top - (1 - k) * 1100, left, width: 700, transform: `rotate(${r0 + (r - r0) * k}deg)`, background: "#fafafa", padding: "22px 22px 90px", boxShadow: "0 30px 60px rgba(0,0,0,0.5)" }}>
      <Img src={splash} style={{ width: "100%", height: 560, objectFit: "cover", objectPosition: pos, filter: color ? "none" : "grayscale(1) contrast(1.2)" }} />
      {children}
    </div>
  );
  return (
    <AbsoluteFill style={{ background: INK, color: "#fff" }}>
      <Chrome page="07 / 13" pageColor="#fff" />
      <div style={{ position: "absolute", top: 120, right: 40, display: "grid", gridTemplateColumns: "repeat(6, 34px)", gap: 14 }}>
        {Array.from({ length: 30 }, (_, i) => {
          const k = sp(ft, 2 + ((i % 6) + Math.floor(i / 6)) * 2, 12, 220);
          return <div key={i} style={{ width: 34, height: 34, borderRadius: 34, background: LILAC, transform: `scale(${k})` }} />;
        })}
      </div>
      <Draw d="M 40 520 C 300 300, 500 900, 820 560 S 1100 900, 980 1200" p={ramp(ft, 8, 40, Easing.inOut(Easing.cubic))} color="#fff" w={4} />
      {polaroid(p1, 330, 170, -24, -9, "40% 30%", false)}
      {polaroid(p2, 380, 240, 22, 5, "45% 8%", true,
        <span style={{ position: "absolute", bottom: 20, right: 30, background: INK, color: "#fff", fontFamily: F.wide, fontWeight: 800, fontSize: 40, padding: "6px 20px", transform: `rotate(-4deg) scale(${1.8 - 0.8 * tag})`, opacity: tag > 0.01 ? 1 : 0 }}>AI GÁNH AI?</span>)}
      <div style={{ position: "absolute", top: 1240, left: 60, right: 60, textAlign: "center", fontFamily: F.wide, fontWeight: 900, fontSize: 110, color: LILAC, lineHeight: 1.05 }}>
        <div style={rise(w1, 60)}>Sát thủ</div><div style={rise(w2, 60)}>cô độc</div>
      </div>
      <div style={{ position: "absolute", top: 1530, left: 90, right: 90, textAlign: "center", fontFamily: F.body, fontWeight: 700, fontSize: 44, lineHeight: 1.3, ...rise(body, 20) }}>
        Thắng {praise.value}% khi đi một mình. Chỉ {tease.value}% khi có anh em.
      </div>
      {Array.from({ length: 8 }, (_, i) => {
        const k = ramp(f, 118 + i, 128 + i, Easing.inOut(Easing.cubic));
        return <div key={i} style={{ position: "absolute", top: i * 240, left: 0, width: 1080, height: 241, background: PAPER, transform: `translateX(${(k - 1) * 1080}px)` }} />;
      })}
    </AbsoluteFill>
  );
};

/* 3. Award: op-art rings open out, the lilac disc lands, laurel leaves grow pair by pair, stars pop, name tag rises. */
const Award = () => {
  const f = useCurrentFrame();
  const ft = twos(f);
  const rings = sp(f, 0, 22, 80);
  const disc = sp(f, 12, 12, 150);
  const r = 1150, n = 14;
  return (
    <AbsoluteFill style={{ background: PAPER, color: INK, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 540 - r, top: 980 - r, width: 2 * r, height: 2 * r, borderRadius: r, transform: `scale(${rings})`, background: `repeating-radial-gradient(circle, ${INK} 0 ${r / n / 2}px, ${PAPER} ${r / n / 2}px ${r / n}px)` }} />
      <Chrome page="12 / 13" pageColor={INK} />
      <Star x={300} y={250} size={110} r={-10} k={sp(ft, 44, 10, 240)} />
      <Star x={500} y={190} size={120} r={0} k={sp(ft, 48, 10, 240)} />
      <Star x={710} y={250} size={110} r={12} k={sp(ft, 52, 10, 240)} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {Array.from({ length: 11 }, (_, i) => {
          const k = sp(ft, 24 + i * 2, 12, 220);
          const leaf = (deg: number, rot: number) => {
            const a = deg * (Math.PI / 180);
            const cx = 540 + Math.cos(a) * 440, cy = 980 - Math.sin(a) * 440;
            return <ellipse cx={cx} cy={cy} rx={22 * k} ry={46 * k} transform={`rotate(${rot} ${cx} ${cy})`} />;
          };
          return (
            <g key={i} fill={PAPER} stroke={INK} strokeWidth={5} opacity={k > 0.01 ? 1 : 0}>
              {leaf(200 + i * 14, -i * 14 + 20)}{leaf(-20 - i * 14, i * 14 - 20)}
            </g>
          );
        })}
      </svg>
      <div style={{ position: "absolute", left: 160, top: 600, width: 760, height: 760, borderRadius: 380, background: LILAC, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", transform: `scale(${disc})` }}>
        <Img src={icon} style={{ width: 160, height: 160, borderRadius: 80, border: `6px solid ${INK}`, ...rise(sp(f, 26), 30) }} />
        <div style={{ fontFamily: F.wide, fontWeight: 900, fontSize: 76, lineHeight: 1.05, marginTop: 24 }}>
          <div style={rise(sp(f, 32), 30)}>Sói đơn độc</div><div style={rise(sp(f, 38), 30)}>2026</div>
        </div>
        <div style={{ fontFamily: F.body, fontWeight: 700, fontSize: 38, marginTop: 20, maxWidth: 560, opacity: ramp(f, 50, 62) }}>{praise.value}% thắng khi solo, cao nhất cả nhóm</div>
      </div>
      <div style={{ position: "absolute", top: 1480, left: 0, right: 0, textAlign: "center", ...rise(sp(f, 62, 14, 160), 200) }}>
        <span style={{ display: "inline-block", background: INK, color: "#fff", fontFamily: F.wide, fontWeight: 800, fontSize: 60, padding: "6px 20px" }}>{name}</span>
      </div>
    </AbsoluteFill>
  );
};

export const Round3 = () => (
  <AbsoluteFill style={{ background: PAPER }}>
    {/* Faders dropped: the user didn't like it. */}
    <Sequence durationInFrames={135}><Polaroid /></Sequence>
    <Sequence from={135} durationInFrames={135}><Award /></Sequence>
  </AbsoluteFill>
);
