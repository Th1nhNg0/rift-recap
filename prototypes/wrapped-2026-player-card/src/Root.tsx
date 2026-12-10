// PROTOTYPE, throwaway (issue #7): three structurally different player-card variants.
// Switch between them in Remotion Studio's composition list (left sidebar).
import { Composition, Still } from "remotion";
import { STYLES } from "./Styles";
import { ROUND2 } from "./Styles2";
import { Round3 } from "./Round3";
import { VariantA } from "./VariantA";
import { VariantB } from "./VariantB";
import { VariantC } from "./VariantC";
import { VariantB2 } from "./VariantB2";
import { VariantB3 } from "./VariantB3";
import { VariantD } from "./VariantD";
import { VariantD2 } from "./VariantD2";
import { VariantD3 } from "./VariantD3";
import { VariantE } from "./VariantE";

const common = { durationInFrames: 300, fps: 30, width: 1080, height: 1920 } as const;

export const Root = () => (
  <>
    <Composition id="A-Kinetic-Type" component={VariantA} {...common} />
    <Composition id="B-Cinematic-Splash" component={VariantB} {...common} />
    <Composition id="C-Versus-Chart" component={VariantC} {...common} />
    <Composition id="B2-Impact" component={VariantB2} {...common} />
    <Composition id="B3-Depth" component={VariantB3} {...common} />
    <Composition id="D-Stories" component={VariantD} {...common} />
    <Composition id="D2-Stories-Motion" component={VariantD2} {...common} />
    <Composition id="D3-Calmer" component={VariantD3} {...common} durationInFrames={405} />
    <Composition id="E-Stop-Motion" component={VariantE} {...common} durationInFrames={270} />
    <Composition id="R3-Spotify-Motion" component={Round3} {...common} durationInFrames={270} />
    {STYLES.map((C, i) => (
      <Still key={i} id={`Style-${String(i + 1).padStart(2, "0")}`} component={C} width={1080} height={1920} />
    ))}
    {ROUND2.map((C, i) => (
      <Still key={`r2-${i}`} id={`R2-${String(i + 1).padStart(2, "0")}`} component={C} width={1080} height={1920} />
    ))}
  </>
);
