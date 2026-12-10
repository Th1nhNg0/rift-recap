// PROTOTYPE, throwaway (issue #7): ten radically different still style frames for the same player card,
// so the user can pick a direction before any more motion work. Same content in each: name, champion,
// 75% alone (praise) vs 48% with friends (tease).
import { loadFont as anton } from "@remotion/google-fonts/Anton";
import { loadFont as bangers } from "@remotion/google-fonts/Bangers";
import { loadFont as barlow } from "@remotion/google-fonts/BarlowCondensed";
import { loadFont as chakra } from "@remotion/google-fonts/ChakraPetch";
import { loadFont as inter } from "@remotion/google-fonts/Inter";
import { loadFont as kanit } from "@remotion/google-fonts/Kanit";
import { loadFont as oswald } from "@remotion/google-fonts/Oswald";
import { loadFont as patrick } from "@remotion/google-fonts/PatrickHand";
import { loadFont as playfair } from "@remotion/google-fonts/PlayfairDisplay";
import { loadFont as saira } from "@remotion/google-fonts/SairaCondensed";
import { loadFont as spaceMono } from "@remotion/google-fonts/SpaceMono";
import { loadFont as spectral } from "@remotion/google-fonts/Spectral";
import { loadFont as vt } from "@remotion/google-fonts/VT323";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { card } from "./data";

const s = { subsets: ["vietnamese", "latin"] as ("vietnamese" | "latin")[] };
const F = {
  anton: anton("normal", s).fontFamily,
  bangers: bangers("normal", s).fontFamily,
  barlow: barlow("normal", { ...s, weights: ["500", "700", "800"] }).fontFamily,
  chakra: chakra("normal", { ...s, weights: ["500", "700"] }).fontFamily,
  inter: inter("normal", { ...s, weights: ["300", "500", "800", "900"] }).fontFamily,
  kanit: kanit("italic", { ...s, weights: ["800", "900"] }).fontFamily,
  oswald: oswald("normal", { ...s, weights: ["500", "700"] }).fontFamily,
  hand: patrick("normal", s).fontFamily,
  playfair: playfair("normal", { ...s, weights: ["700", "900"] }).fontFamily,
  playfairI: playfair("italic", { ...s, weights: ["700"] }).fontFamily,
  saira: saira("normal", { ...s, weights: ["800", "900"] }).fontFamily,
  mono: spaceMono("normal", { ...s, weights: ["400", "700"] }).fontFamily,
  spectral: spectral("normal", { ...s, weights: ["600", "800"] }).fontFamily,
  vt: vt("normal", s).fontFamily,
};
const splash = staticFile("splash.jpg");
const icon = staticFile("icon.png");
const { name, champion, praise, tease, games, winRate, role } = card;
const grain =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.4 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

/* 01 Hextech: the League client's own language: gold filigree frames, deep blue, serif caps. */
export const S01 = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 30%, #0a323c 0%, #010a13 70%)", color: "#f0e6d2", fontFamily: F.barlow }}>
    <Img src={splash} style={{ position: "absolute", top: 0, width: "100%", height: 1100, objectFit: "cover", objectPosition: "45% 10%", maskImage: "linear-gradient(180deg, black 55%, transparent)", WebkitMaskImage: "linear-gradient(180deg, black 55%, transparent)" }} />
    <div style={{ position: "absolute", top: 60, left: 0, right: 0, textAlign: "center", fontFamily: F.spectral, fontWeight: 800, fontSize: 40, letterSpacing: 18, color: "#c8aa6e" }}>MÙA 2026</div>
    <div style={{ position: "absolute", top: 900, left: 70, right: 70, border: "3px solid #c8aa6e", outline: "1px solid #785a28", outlineOffset: 10, background: "rgba(1,10,19,0.88)", padding: "50px 40px", textAlign: "center" }}>
      <div style={{ fontFamily: F.spectral, fontWeight: 800, fontSize: 100, color: "#f0e6d2", textTransform: "uppercase", letterSpacing: 4 }}>{name}</div>
      <div style={{ fontSize: 44, color: "#a09b8c", letterSpacing: 6, textTransform: "uppercase" }}>{role} · {champion.name}</div>
      <div style={{ height: 2, background: "linear-gradient(90deg, transparent, #c8aa6e, transparent)", margin: "40px 0" }} />
      <div style={{ display: "flex", justifyContent: "space-around" }}>
        {[[praise, "#0ac8b9"], [tease, "#e84057"]].map(([x, c]: any) => (
          <div key={x.label}>
            <div style={{ fontFamily: F.spectral, fontWeight: 800, fontSize: 170, color: c, lineHeight: 1 }}>{x.value}%</div>
            <div style={{ fontSize: 46, fontWeight: 700, textTransform: "uppercase", letterSpacing: 3 }}>{x.label}</div>
            <div style={{ fontSize: 36, color: "#a09b8c" }}>{x.games} trận</div>
          </div>
        ))}
      </div>
    </div>
  </AbsoluteFill>
);

/* 02 Fighting game select: slanted panels, huge italic caps, VS energy, player-1 vs player-2. */
export const S02 = () => (
  <AbsoluteFill style={{ background: "#0b0b12", fontFamily: F.saira, overflow: "hidden" }}>
    <div style={{ position: "absolute", inset: "-200px -300px", background: "repeating-linear-gradient(115deg, #111827 0 60px, #0b0b12 60px 120px)" }} />
    <div style={{ position: "absolute", top: 0, left: -200, width: 1100, height: 1920, background: "linear-gradient(180deg, #ffd400, #ff7a00)", clipPath: "polygon(0 0, 100% 0, 55% 100%, 0 100%)", opacity: 0.95 }} />
    <Img src={splash} style={{ position: "absolute", top: 120, left: -260, width: 1500, height: 1250, objectFit: "cover", objectPosition: "40% 10%", clipPath: "polygon(18% 0, 100% 0, 70% 100%, 18% 100%)" }} />
    <div style={{ position: "absolute", top: 70, left: 50, fontStyle: "italic", fontWeight: 900, fontSize: 70, color: "#0b0b12", background: "#fff", padding: "0 24px", transform: "skewX(-12deg)" }}>P1 · CHỌN TƯỚNG</div>
    <div style={{ position: "absolute", top: 1180, left: 40, right: 40, fontStyle: "italic", fontWeight: 900, fontSize: 150, lineHeight: 0.9, color: "#fff", textShadow: "8px 8px 0 #ff2d55", transform: "skewX(-10deg)", textTransform: "uppercase" }}>{name}</div>
    <div style={{ position: "absolute", bottom: 120, left: 40, right: 40, display: "flex", gap: 24, transform: "skewX(-10deg)" }}>
      <div style={{ flex: 1, background: "#00e5ff", padding: "24px 30px", color: "#0b0b12" }}>
        <div style={{ fontWeight: 900, fontSize: 140, lineHeight: 1, fontStyle: "italic" }}>{praise.value}%</div>
        <div style={{ fontWeight: 800, fontSize: 44 }}>SOLO · {praise.games}</div>
      </div>
      <div style={{ alignSelf: "center", fontWeight: 900, fontStyle: "italic", fontSize: 110, color: "#ffd400" }}>VS</div>
      <div style={{ flex: 1, background: "#ff2d55", padding: "24px 30px", color: "#fff" }}>
        <div style={{ fontWeight: 900, fontSize: 140, lineHeight: 1, fontStyle: "italic" }}>{tease.value}%</div>
        <div style={{ fontWeight: 800, fontSize: 44 }}>ANH EM · {tease.games}</div>
      </div>
    </div>
  </AbsoluteFill>
);

/* 03 Holo trading card: a collectible card with foil shimmer, rarity, stat block, flavour text. */
export const S03 = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 40%, #312e81, #0f0a1f 70%)", fontFamily: F.chakra, alignItems: "center", justifyContent: "center" }}>
    <div style={{ width: 900, height: 1500, borderRadius: 48, padding: 24, background: "linear-gradient(135deg, #ffd6e8, #b8f2ff 25%, #fff6b0 50%, #c8b6ff 75%, #b8ffd9)", boxShadow: "0 60px 120px rgba(0,0,0,0.6)" }}>
      <div style={{ height: "100%", borderRadius: 30, background: "#14112b", padding: 34, display: "flex", flexDirection: "column", color: "white" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontSize: 62, fontWeight: 700 }}>{name}</div>
          <div style={{ fontSize: 36, color: "#fde68a" }}>★★★★☆</div>
        </div>
        <div style={{ position: "relative", height: 620, marginTop: 20, borderRadius: 18, overflow: "hidden", border: "4px solid #fde68a" }}>
          <Img src={splash} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "45% 10%" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(120deg, transparent 20%, rgba(255,255,255,0.45) 35%, rgba(180,255,255,0.25) 42%, transparent 55%)", mixBlendMode: "overlay" }} />
        </div>
        <div style={{ fontSize: 34, color: "#a5b4fc", marginTop: 16 }}>Đường giữa · Sát thủ · {champion.name} ×{champion.games}</div>
        {[[`Một mình`, praise.value, "#5eead4", praise.games], [`Với anh em`, tease.value, "#fb7185", tease.games]].map(([l, v, c, g]: any) => (
          <div key={l} style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 30 }}>
            <div style={{ width: 70, height: 70, borderRadius: 35, background: c }} />
            <div style={{ flex: 1, fontSize: 50, fontWeight: 700 }}>{l}<div style={{ fontSize: 30, color: "#94a3b8", fontWeight: 500 }}>{g} trận</div></div>
            <div style={{ fontSize: 110, fontWeight: 700, color: c }}>{v}</div>
          </div>
        ))}
        <div style={{ marginTop: "auto", fontSize: 32, fontStyle: "italic", color: "#c4b5fd", borderTop: "2px solid #312e81", paddingTop: 20 }}>“Mạnh nhất khi không ai đi cùng.”</div>
      </div>
    </div>
  </AbsoluteFill>
);

/* 04 Magazine cover: full-bleed photo, masthead, editorial serif cover lines. */
export const S04 = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Img src={splash} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "42% 0%" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.15), rgba(0,0,0,0) 40%, rgba(0,0,0,0.75))" }} />
    <div style={{ position: "absolute", top: 40, left: 0, right: 0, textAlign: "center", fontFamily: F.playfair, fontWeight: 900, fontSize: 250, color: "#ff3b3b", letterSpacing: -6, lineHeight: 1 }}>RIFT</div>
    <div style={{ position: "absolute", top: 300, left: 60, fontFamily: F.inter, fontWeight: 800, fontSize: 30, letterSpacing: 6, color: "white" }}>SỐ ĐẶC BIỆT · TỔNG KẾT 2026</div>
    <div style={{ position: "absolute", top: 520, right: 60, width: 380, textAlign: "right", color: "white", fontFamily: F.inter }}>
      <div style={{ fontFamily: F.playfair, fontWeight: 900, fontSize: 130, lineHeight: 1 }}>{praise.value}%</div>
      <div style={{ fontWeight: 500, fontSize: 36 }}>khi đi một mình. Bí quyết nằm ở đâu?</div>
    </div>
    <div style={{ position: "absolute", bottom: 90, left: 60, right: 60, color: "white" }}>
      <div style={{ fontFamily: F.playfairI, fontWeight: 700, fontSize: 60, color: "#ffd166" }}>Độc quyền</div>
      <div style={{ fontFamily: F.playfair, fontWeight: 900, fontSize: 130, lineHeight: 0.95 }}>{name}</div>
      <div style={{ fontFamily: F.inter, fontWeight: 500, fontSize: 40, marginTop: 20, maxWidth: 820 }}>
        Chỉ thắng <b style={{ color: "#ff3b3b" }}>{tease.value}%</b> khi chơi cùng anh em. Ai là gánh nặng?
      </div>
    </div>
  </AbsoluteFill>
);

/* 05 Tabloid front page: newsprint, screaming headline, grainy photo, columns. */
export const S05 = () => (
  <AbsoluteFill style={{ background: "#f1ead8", backgroundImage: grain, color: "#111", fontFamily: F.playfair, padding: 50 }}>
    <div style={{ textAlign: "center", borderBottom: "6px double #111", paddingBottom: 10 }}>
      <div style={{ fontWeight: 900, fontSize: 120, letterSpacing: -2 }}>Tin Rift</div>
      <div style={{ fontFamily: F.oswald, fontSize: 28, letterSpacing: 4, display: "flex", justifyContent: "space-between" }}><span>SỐ 2026</span><span>THỨ BẢY, 31.12</span><span>GIÁ: 1 FLASH</span></div>
    </div>
    <div style={{ fontFamily: F.oswald, fontWeight: 700, fontSize: 150, lineHeight: 0.92, textTransform: "uppercase", marginTop: 30 }}>
      Gánh team <span style={{ color: "#c1121f" }}>{praise.value}%</span>, đi cùng anh em chỉ <span style={{ color: "#c1121f" }}>{tease.value}%</span>!
    </div>
    <Img src={splash} style={{ width: "100%", height: 560, objectFit: "cover", objectPosition: "45% 15%", marginTop: 30, filter: "grayscale(1) contrast(1.3)" }} />
    <div style={{ fontFamily: F.oswald, fontSize: 28, marginTop: 8 }}>ẢNH: {name} cùng Akali, {champion.games} trận trong năm.</div>
    <div style={{ display: "flex", gap: 30, marginTop: 24, fontFamily: F.playfair, fontSize: 32, lineHeight: 1.35, textAlign: "justify" }}>
      <div style={{ flex: 1 }}><b>HÀ NỘI —</b> Sau {games} trận, giới chuyên môn xác nhận {name} thắng {praise.value}% trong {praise.games} trận không có anh em nào đi cùng.</div>
      <div style={{ flex: 1 }}>Trái lại, {tease.games} trận cùng team chỉ thắng {tease.value}%. Các anh em từ chối bình luận. <i>(Xem tiếp trang 7)</i></div>
    </div>
  </AbsoluteFill>
);

/* 06 Comic: halftone, action lines, panels, speech bubble. */
export const S06 = () => (
  <AbsoluteFill style={{ background: "#fff", padding: 30, fontFamily: F.bangers, gap: 24, display: "flex", flexDirection: "column" }}>
    <div style={{ position: "relative", flex: 1.2, border: "10px solid #111", overflow: "hidden", background: "#ffde00" }}>
      <div style={{ position: "absolute", inset: 0, background: "repeating-conic-gradient(from 0deg at 60% 45%, #ffb700 0 4deg, #ffde00 4deg 10deg)" }} />
      <Img src={splash} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "45% 10%", mixBlendMode: "multiply" }} />
      <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(#0003 2px, transparent 2.5px)", backgroundSize: "12px 12px" }} />
      <div style={{ position: "absolute", top: 30, left: 30, background: "#fff", border: "6px solid #111", padding: "6px 24px", fontSize: 54 }}>{name}</div>
      <div style={{ position: "absolute", bottom: 40, right: 30, width: 560, background: "#fff", border: "6px solid #111", borderRadius: 60, padding: "24px 36px", fontFamily: F.hand, fontSize: 52, lineHeight: 1.1 }}>Một mình tao cũng thắng {praise.value}%!</div>
    </div>
    <div style={{ display: "flex", gap: 24, flex: 1 }}>
      <div style={{ flex: 1, border: "10px solid #111", background: "#00b4d8", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "#fff", WebkitTextStroke: "4px #111" }}>
        <div style={{ fontSize: 240, lineHeight: 1 }}>{praise.value}%</div>
        <div style={{ fontSize: 60 }}>SOLO!</div>
      </div>
      <div style={{ flex: 1, border: "10px solid #111", background: "#ef233c", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "#fff", WebkitTextStroke: "4px #111", transform: "rotate(2deg)" }}>
        <div style={{ fontSize: 240, lineHeight: 1 }}>{tease.value}%</div>
        <div style={{ fontSize: 60 }}>CÓ ANH EM…</div>
      </div>
    </div>
  </AbsoluteFill>
);

/* 07 Synthwave: neon grid, sun, chrome italic type, glow. */
export const S07 = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg, #12002b 0%, #3b0a5c 45%, #0a0018 60%)", fontFamily: F.kanit, overflow: "hidden" }}>
    <div style={{ position: "absolute", top: 380, left: 190, width: 700, height: 700, borderRadius: 350, background: "repeating-linear-gradient(180deg, #ffd319 0 40px, #ff2975 40px 46px)", maskImage: "linear-gradient(180deg, black 60%, transparent 100%)", WebkitMaskImage: "linear-gradient(180deg, black 60%, transparent 100%)" }} />
    <Img src={splash} style={{ position: "absolute", top: 300, left: 0, width: "100%", height: 860, objectFit: "cover", objectPosition: "45% 5%", opacity: 0.9, maskImage: "radial-gradient(ellipse at 50% 40%, black 45%, transparent 75%)", WebkitMaskImage: "radial-gradient(ellipse at 50% 40%, black 40%, transparent 72%)" }} />
    <div style={{ position: "absolute", top: 1150, left: -400, right: -400, height: 900, background: "repeating-linear-gradient(90deg, #ff2975 0 4px, transparent 4px 120px), repeating-linear-gradient(0deg, #ff2975 0 4px, transparent 4px 90px)", transform: "perspective(500px) rotateX(60deg)", transformOrigin: "top", opacity: 0.8 }} />
    <div style={{ position: "absolute", top: 90, left: 0, right: 0, textAlign: "center", fontWeight: 900, fontStyle: "italic", fontSize: 120, lineHeight: 1, background: "linear-gradient(180deg, #e0f7ff 0%, #8ad8ff 45%, #2a1a5e 50%, #ff7ad9 100%)", WebkitBackgroundClip: "text", color: "transparent", filter: "drop-shadow(0 0 20px #ff2975)" }}>{name}</div>
    <div style={{ position: "absolute", bottom: 140, left: 60, right: 60, display: "flex", justifyContent: "space-between", color: "#fff", fontStyle: "italic" }}>
      {[[praise, "#00f0ff"], [tease, "#ff2975"]].map(([x, c]: any) => (
        <div key={x.label} style={{ textAlign: "center" }}>
          <div style={{ fontWeight: 900, fontSize: 190, lineHeight: 1, color: c, textShadow: `0 0 30px ${c}, 0 0 60px ${c}` }}>{x.value}%</div>
          <div style={{ fontWeight: 800, fontSize: 48 }}>{x.label}</div>
        </div>
      ))}
    </div>
  </AbsoluteFill>
);

/* 08 Pixel RPG: status screen with HP-style bars, dialogue box, chunky pixels. */
export const S08 = () => (
  <AbsoluteFill style={{ background: "#1a1c2c", fontFamily: F.vt, color: "#f4f4f4", padding: 50, imageRendering: "pixelated" }}>
    <div style={{ border: "8px solid #f4f4f4", boxShadow: "0 0 0 8px #333c57", padding: 30, display: "flex", gap: 30 }}>
      <Img src={icon} style={{ width: 300, height: 300, imageRendering: "pixelated", filter: "contrast(1.2)", border: "6px solid #f4f4f4" }} />
      <div>
        <div style={{ fontSize: 96, lineHeight: 1 }}>{name}</div>
        <div style={{ fontSize: 56, color: "#ffcd75" }}>LV.{games} · {role}</div>
        <div style={{ fontSize: 56, color: "#a7f070" }}>TƯỚNG: {champion.name.toUpperCase()} ×{champion.games}</div>
      </div>
    </div>
    <div style={{ border: "8px solid #f4f4f4", boxShadow: "0 0 0 8px #333c57", padding: 30, marginTop: 50 }}>
      {[["SOLO", praise.value, "#38b764"], ["ANH EM", tease.value, "#b13e53"], ["TỔNG", winRate, "#41a6f6"]].map(([l, v, c]: any) => (
        <div key={l} style={{ marginBottom: 30 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 72 }}><span>{l}</span><span>{v}%</span></div>
          <div style={{ height: 50, background: "#333c57", border: "6px solid #f4f4f4", display: "flex" }}>
            {Array.from({ length: 20 }, (_, i) => <div key={i} style={{ flex: 1, margin: 3, background: i < Math.round(v / 5) ? c : "transparent" }} />)}
          </div>
        </div>
      ))}
    </div>
    <div style={{ position: "absolute", bottom: 60, left: 50, right: 50, border: "8px solid #f4f4f4", boxShadow: "0 0 0 8px #333c57", background: "#29366f", padding: 34, fontSize: 64, lineHeight: 1.15 }}>
      ▶ Khi có ANH EM vào party, chỉ số giảm 27%! Đồng đội đã bị loại khỏi tổ đội?
    </div>
  </AbsoluteFill>
);

/* 09 Riso print poster: two spot inks, misregistration, grain, big condensed type. */
export const S09 = () => (
  <AbsoluteFill style={{ background: "#f5efe1", fontFamily: F.anton, overflow: "hidden" }}>
    <div style={{ position: "absolute", top: 120, left: 80, width: 920, height: 820, mixBlendMode: "multiply" }}>
      <Img src={splash} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "45% 10%", filter: "grayscale(1) contrast(1.6) brightness(1.1) sepia(1) hue-rotate(150deg) saturate(4)", mixBlendMode: "multiply", opacity: 0.9 }} />
      <Img src={splash} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "45% 10%", filter: "grayscale(1) contrast(2) sepia(1) hue-rotate(-30deg) saturate(6)", mixBlendMode: "multiply", opacity: 0.55, transform: "translate(14px, 10px)" }} />
    </div>
    <div style={{ position: "absolute", top: 40, left: 80, fontFamily: F.mono, fontSize: 30, color: "#0078bf" }}>RIFT/2026 — ẤN BẢN GIỚI HẠN 1/10</div>
    <div style={{ position: "absolute", top: 970, left: 60, fontSize: 330, lineHeight: 0.85, color: "#ff48b0", mixBlendMode: "multiply" }}>{praise.value}</div>
    <div style={{ position: "absolute", top: 985, left: 520, fontSize: 330, lineHeight: 0.85, color: "#0078bf", mixBlendMode: "multiply" }}>{tease.value}</div>
    <div style={{ position: "absolute", top: 1320, left: 70, right: 70, fontSize: 120, lineHeight: 0.95, color: "#0078bf", textTransform: "uppercase", mixBlendMode: "multiply" }}>{name}</div>
    <div style={{ position: "absolute", bottom: 80, left: 70, right: 70, fontFamily: F.mono, fontSize: 34, color: "#222", display: "flex", justifyContent: "space-between" }}>
      <span style={{ color: "#ff48b0" }}>■ {praise.value}% một mình</span><span style={{ color: "#0078bf" }}>■ {tease.value}% với anh em</span>
    </div>
    <AbsoluteFill style={{ backgroundImage: grain, mixBlendMode: "multiply", opacity: 0.6 }} />
  </AbsoluteFill>
);

/* 10 Glass minimal: soft gradient blobs, frosted cards, quiet type: the Apple-recap look. */
export const S10 = () => (
  <AbsoluteFill style={{ background: "#0d0f1a", fontFamily: F.inter, color: "white", overflow: "hidden" }}>
    <div style={{ position: "absolute", top: -200, left: -200, width: 900, height: 900, borderRadius: 450, background: "#7c3aed", filter: "blur(160px)", opacity: 0.8 }} />
    <div style={{ position: "absolute", bottom: -100, right: -250, width: 900, height: 900, borderRadius: 450, background: "#06b6d4", filter: "blur(170px)", opacity: 0.6 }} />
    <div style={{ position: "absolute", top: 120, left: 80, right: 80 }}>
      <div style={{ fontWeight: 300, fontSize: 44, opacity: 0.7 }}>Năm 2026 của</div>
      <div style={{ fontWeight: 900, fontSize: 120, letterSpacing: -4, lineHeight: 1.05 }}>{name}</div>
    </div>
    <div style={{ position: "absolute", top: 470, left: 80, right: 80, height: 520, borderRadius: 48, overflow: "hidden", boxShadow: "0 40px 80px rgba(0,0,0,0.4)" }}>
      <Img src={splash} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "45% 12%" }} />
    </div>
    <div style={{ position: "absolute", top: 1050, left: 80, right: 80, display: "flex", flexDirection: "column", gap: 30 }}>
      {[[praise, "Khi chơi một mình", "#5eead4"], [tease, "Khi có anh em", "#fda4af"]].map(([x, l, c]: any) => (
        <div key={l} style={{ borderRadius: 40, padding: "40px 50px", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.18)", backdropFilter: "blur(30px)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div><div style={{ fontWeight: 500, fontSize: 44 }}>{l}</div><div style={{ fontWeight: 300, fontSize: 34, opacity: 0.7 }}>{x.games} trận</div></div>
          <div style={{ fontWeight: 900, fontSize: 150, letterSpacing: -6, color: c }}>{x.value}%</div>
        </div>
      ))}
    </div>
  </AbsoluteFill>
);

export const STYLES = [S01, S02, S03, S04, S05, S06, S07, S08, S09, S10];
