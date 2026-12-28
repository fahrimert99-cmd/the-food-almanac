// Sahne 56 — özet kontrol listesi.
import React from "react";
import { AbsoluteFill, Baslik, Kamera, Liste, Panel, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S56: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <AbsoluteFill style={{ backgroundColor: RENK.kagit }}>
      <Kamera gorsel="tam/56" sinirla={false} pencere={kameraYolu(t, s.sure, [260, 0, 1920], [290, 20, 1860])} />
      <Panel a={1} taraf="sag" genislik={760} opak={0.97} />
      <Baslik t={t} bas={K(0, "Choose")} metin="IN SHORT" x={1290} y={260} boyut={110} renk={RENK.koyuYesil} />
      <Liste t={t} x={1290} y={380} aralik={120} boyut={34} genislik={600} isaret="onay" ogeler={[
        { bas: K(0, "ground"), metin: "GROUND SEED" },
        { bas: K(0, "teaspoon"), metin: "START: 1 TEASPOON" },
        { bas: K(0, "plenty"), metin: "PLENTY OF FLUID" },
        { bas: K(0, "away"), metin: "AWAY FROM MEDICINES" },
      ]} />
    </AbsoluteFill>
  );
};

export default S56;
