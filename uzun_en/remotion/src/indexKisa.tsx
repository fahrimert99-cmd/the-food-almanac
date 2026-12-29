import React from "react";
import { Composition, registerRoot } from "remotion";
import { Kisa, KisaVeri } from "./Kisa";
registerRoot(() => (
  <Composition id="Kisa" component={Kisa} width={1080} height={1920} fps={24} durationInFrames={24}
    defaultProps={{ fps: 24, toplam: 1, baslik: [], kanal: "", kapanis: 1, parcalar: [], altyazi: [] } as KisaVeri}
    calculateMetadata={({ props }) => ({ durationInFrames: Math.round(props.toplam * props.fps), fps: props.fps })} />
));
