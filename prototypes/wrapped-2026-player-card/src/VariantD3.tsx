// PROTOTYPE iteration D3 "Calmer stories" (issue #7), after feedback on D2: too fast, too much at once,
// no jiggle at the end. Pages last 4.5 s, one thing appears at a time (number, then headline, then the line,
// then the illustration), nothing keeps moving once it has landed, and the noise (footer, confetti) is cut back.
// Based on D2: D's layout with the motion studied frame by frame on
// chess.com's Year in Chess:
//  1. beats change with a carousel push (old page out left, new page in from the right), not a cut;
//  2. the big number counts up with ease-out while a lighter ghost copy trails it, merging when it lands;
//  3. headline and cheeky line are static: only the number moves;
//  4. the illustration swings in from the lower left, overshoots, settles, then keeps an idle rocking loop;
//  5. a dark background silhouette rises in late behind the illustration for depth;
//  6. lists build up item by item; background colour follows the page with a soft glow; a continuous progress bar.
import { loadFont } from "@remotion/google-fonts/Montserrat";
import { AbsoluteFill, Easing, Img, interpolate, interpolateColors, random, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { card } from "./data";

const { fontFamily } = loadFont("normal", { weights: ["600", "800", "900"], subsets: ["vietnamese", "latin"] });
const alpha = (c: string, pct: number) => `color-mix(in srgb, ${c} ${pct}%, transparent)`;

const PAGES = [
  { from: 0, accent: "#81b64c", bg: "#0e2a24" },
  { from: 135, accent: "#2dd4bf", bg: "#0b2533" },
  { from: 270, accent: "#ff6b4a", bg: "#3a0d0d" },
];
const PUSH = 22; // frames a carousel push takes

const ease = Easing.out(Easing.cubic);
const countAt = (t: number, value: number, length: number) => value * ease(Math.min(1, Math.max(0, t / length)));

/** 2: count-up with a ghost copy that lags 5 frames behind and fades out once the count lands. */
const CountUp = ({ t, value, suffix, accent }: { t: number; value: number; suffix: string; accent: string }) => {
  const length = 45;
  const main = Math.round(countAt(t, value, length));
  const ghost = Math.round(countAt(t - 5, value, length));
  const ghostOpacity = interpolate(t, [length - 4, length + 8], [0.55, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const style = { fontSize: 300, fontWeight: 900, lineHeight: 1, letterSpacing: -12, fontVariantNumeric: "tabular-nums" as const };
  return (
    <div style={{ position: "relative", textAlign: "center", height: 310 }}>
      <div style={{ ...style, position: "absolute", inset: 0, color: alpha(accent, 45), transform: "translate(14px, 10px)", opacity: ghostOpacity }}>{ghost}{suffix}</div>
      <div style={{ ...style, position: "absolute", inset: 0, color: accent, textShadow: `0 10px 0 ${alpha("#000000", 25)}` }}>{main}{suffix}</div>
    </div>
  );
};

/** 4 + 5: tiles swing in from the lower left with overshoot, then rock in an idle loop; a silhouette rises late behind. */
const Illustration = ({ t, accent, crack }: { t: number; accent: string; crack?: boolean }) => {
  const { fps } = useVideoConfig();
  const sil = spring({ frame: t - 85, fps, config: { damping: 30 } });
  return (
    <div style={{ position: "absolute", bottom: 230, left: 0, right: 0, height: 640 }}>
      <Img src={staticFile("splash.jpg")} style={{ position: "absolute", left: 140, bottom: 40 + (1 - sil) * -260, width: 800, height: 600, objectFit: "cover", objectPosition: "45% 0%", filter: "grayscale(1) brightness(0.55) contrast(1.4) blur(2px)", mixBlendMode: "luminosity", opacity: 0.7 * sil, maskImage: "radial-gradient(ellipse at 50% 45%, black 35%, transparent 70%)", WebkitMaskImage: "radial-gradient(ellipse at 50% 45%, black 35%, transparent 70%)" }} />
      <div style={{ position: "absolute", inset: 0, perspective: 1600 }}>
        {[2, 1, 0].map((i) => {
          const s = spring({ frame: t - 70 - (2 - i) * 5, fps, config: { damping: 14, mass: 0.9, stiffness: 90 } });
          const idle = 0;
          const flip = 0;
          const quake = 0;
          return (
            <div key={i} style={{ position: "absolute", left: 330 + (i - 1) * 150 + quake, bottom: 60 + i * 26, width: 400, height: 400, borderRadius: 52, overflow: "hidden", border: "10px solid white", boxShadow: `0 28px 0 ${alpha("#000000", 35)}`, transform: `translate(${(1 - s) * -900}px, ${(1 - s) * 700}px) rotate(${(i - 1) * 11 + idle * 4 + (1 - s) * -60}deg) rotateY(${flip}deg) rotateX(${12 + idle * 3}deg)`, filter: crack && i !== 1 ? "grayscale(0.8)" : "none" }}>
              <Img src={staticFile("icon.png")} style={{ width: "100%", height: "100%", objectFit: "cover", transform: "scale(1.12)" }} />
              {crack && i === 1 && t > 100 && (
                <svg viewBox="0 0 100 100" style={{ position: "absolute", inset: 0 }}>
                  <path d="M55 0 L48 30 L60 45 L42 70 L52 100" stroke="white" strokeWidth={3} fill="none" strokeDasharray={140} strokeDashoffset={interpolate(t - 100, [0, 12], [140, 0], { extrapolateRight: "clamp" })} />
                </svg>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** 6: rows build up one after another. */
const Rows = ({ t, accent }: { t: number; accent: string }) => {
  const { fps } = useVideoConfig();
  const rows: [string, string][] = [["Trận", `${card.games}`], ["Tỷ lệ thắng", `${card.winRate}%`], ["Vai trò", card.role]];
  return (
    <div style={{ position: "absolute", bottom: 300, left: 90, right: 90, display: "flex", flexDirection: "column", gap: 22 }}>
      {rows.map(([k, v], i) => {
        const s = spring({ frame: t - 70 - i * 10, fps, config: { damping: 14 } });
        return (
          <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "32px 44px", borderRadius: 24, background: "#ffffff14", opacity: s, transform: `translateY(${(1 - s) * 60}px) scale(${0.9 + 0.1 * s})` }}>
            <span style={{ fontSize: 50, fontWeight: 800, color: "white" }}>{k}</span>
            <span style={{ fontSize: 50, fontWeight: 800, color: accent }}>{v}</span>
          </div>
        );
      })}
    </div>
  );
};

const reveal = (t: number, at: number) => {
  const o = interpolate(t - at, [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  return { opacity: o, transform: `translateY(${(1 - o) * 30}px)` };
};

const Copy = ({ t, title, children }: { t: number; title: string; children: React.ReactNode }) => (
  <>
    <div style={{ textAlign: "center", fontSize: 92, fontWeight: 900, color: "white", lineHeight: 1.05, ...reveal(t, 40) }}>{title}</div>
    <div style={{ textAlign: "center", fontSize: 44, fontWeight: 600, color: "#ffffffcc", marginTop: 26, lineHeight: 1.4, ...reveal(t, 58) }}>{children}</div>
  </>
);

const Page = ({ index, t }: { index: number; t: number }) => {
  const { accent } = PAGES[index];
  const hi = (s: string) => <span style={{ color: accent }}>{s}</span>;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 250, left: 60, right: 60 }}>
        {index === 0 && (
          <>
            <CountUp t={t} value={card.champion.games} suffix="" accent={accent} />
            <Copy t={t} title={`game ${card.champion.name}`}>{hi("Bạn đời")} của năm 2026.<br />Chung thủy ghê.</Copy>
          </>
        )}
        {index === 1 && (
          <>
            <CountUp t={t} value={card.praise.value} suffix="%" accent={accent} />
            <Copy t={t} title="thắng khi solo">{hi(`${card.praise.games} game`)} không có anh em nào.<br />Gánh team là chuyện nhỏ.</Copy>
          </>
        )}
        {index === 2 && (
          <>
            <CountUp t={t} value={card.tease.value} suffix="%" accent={accent} />
            <Copy t={t} title="khi có anh em">{hi(`${card.tease.games} game`)} cùng team.<br />Ai mới là tạ đây?</Copy>
          </>
        )}
      </div>
      {index === 0 && <Rows t={t} accent={accent} />}
      {index === 1 && <Illustration t={t} accent={accent} />}
      {index === 2 && <Illustration t={t} accent={accent} crack />}
    </AbsoluteFill>
  );
};

export const VariantD3 = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const bg = interpolateColors(frame, [135, 135 + PUSH, 270, 270 + PUSH], [PAGES[0].bg, PAGES[1].bg, PAGES[1].bg, PAGES[2].bg]);
  const accent = interpolateColors(frame, [135, 135 + PUSH, 270, 270 + PUSH], [PAGES[0].accent, PAGES[1].accent, PAGES[1].accent, PAGES[2].accent]);
  return (
    <AbsoluteFill style={{ fontFamily, backgroundColor: bg, backgroundImage: `radial-gradient(circle at 50% 32%, ${alpha(accent, 30)} 0%, ${bg} 62%)`, overflow: "hidden" }}>
      {[0, 1, 2].map((i) => (
        <div key={i} style={{ position: "absolute", top: -400, left: 150 + i * 330 + Math.sin(frame / 120 + i) * 20, width: 170 + i * 50, height: 2800, background: `linear-gradient(180deg, ${alpha(accent, 0)}, ${alpha(accent, 14)} 40%, ${alpha(accent, 0)})`, transform: "rotate(28deg)" }} />
      ))}
      {Array.from({ length: 6 }, (_, i) => {
        const y = (random(`cy${i}`) * 2000 + frame * (0.5 + random(`cv${i}`) * 0.8)) % 2000 - 60;
        const size = 22 + random(`cs${i}`) * 30;
        return <div key={i} style={{ position: "absolute", left: random(`cx${i}`) * 1080, top: y, width: size, height: size * 0.7, borderRadius: 6, background: i % 3 ? alpha(accent, 40) : "#ffffff22", transform: `rotate(${frame * 0.6 + i * 40}deg)` }} />;
      })}

      {PAGES.map((p, i) => {
        const next = PAGES[i + 1];
        const inS = i === 0 ? 1 : spring({ frame: frame - p.from, fps, config: { damping: 200 }, durationInFrames: PUSH });
        const outS = next ? spring({ frame: frame - next.from, fps, config: { damping: 200 }, durationInFrames: PUSH }) : 0;
        const x = (1 - inS) * 1080 - outS * 1080;
        if (x >= 1080 || x <= -1080) return null;
        return (
          <AbsoluteFill key={i} style={{ transform: `translateX(${x}px)` }}>
            <Page index={i} t={frame - p.from} />
          </AbsoluteFill>
        );
      })}

      <div style={{ position: "absolute", top: 70, left: 60, right: 60 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 22 }}>
          <Img src={staticFile("icon.png")} style={{ width: 64, height: 64, borderRadius: 12 }} />
          <div style={{ fontSize: 34, fontWeight: 800, color: "white" }}>{card.name}</div>
          <div style={{ marginLeft: "auto", fontSize: 30, fontWeight: 800, color: "#ffffff88", letterSpacing: 4 }}>WRAPPED 2026</div>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          {PAGES.map((p, i) => (
            <div key={i} style={{ flex: 1, height: 8, borderRadius: 4, background: "#ffffff30", overflow: "hidden" }}>
              <div style={{ height: "100%", background: "white", width: `${interpolate(frame, [p.from, p.from + 135], [0, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}%` }} />
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
