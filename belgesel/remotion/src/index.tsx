import React from "react";
import { Composition, registerRoot } from "remotion";
import { Belgesel, BelgeselVeri } from "./Belgesel";
registerRoot(() => (
  <Composition id="Belgesel" component={Belgesel} width={1920} height={1080} fps={24} durationInFrames={24}
    defaultProps={{ fps: 24, kare: 24, cekimler: [], yazilar: [], bitis: 24 } as BelgeselVeri}
    calculateMetadata={({ props }) => ({ durationInFrames: props.kare, fps: props.fps })} />
));
