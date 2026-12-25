// Sahne 60 — terazi: küçük-orta ağrı azalması ve temkin gerekçeleri.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S60: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/60" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1840])}>
        <Etiket t={t} bas={K(1, "weaknesses")} capa={[1200, 245]} konum={[1590, 160]} metin="REAL TRIAL WEAKNESSES" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "industry money")} capa={[1450, 610]} konum={[1600, 870]} metin="INDUSTRY MONEY" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "placebo")} capa={[560, 560]} konum={[330, 870]} metin="PLACEBO EFFECT" renk={RENK.lacivert} />
      </Kamera>
      <Not t={t} bas={K(0, "Pooled trials")} metin="POOLED TRIALS" x={74} y={92} boyut={32} agirlik={800} renk={RENK.altin} />
      <BaslikBlok t={t} bas={K(0, "small")} satirlar={["SMALL TO", "MODERATE"]} x={70} y={200} boyut={84} />
      <Not t={t} bas={K(0, "drop")} metin="drop in osteoarthritis pain" x={74} y={355} boyut={32} genislik={330} />
    </>
  );
};

export default S60;
