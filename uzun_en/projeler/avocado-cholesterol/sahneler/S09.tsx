// Sahne 9 — LDL: damar gravürü solda, açıklama sağda.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const Riskli: React.FC<{ t: number; bas: number; x: number; y: number; metin: string }> = ({ t, bas, x, y, metin }) => {
  const [sc, a] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: a, transform: `scale(${sc})` }}>
      <Hap metin={metin} renk={RENK.mercan} boyut={34} />
    </div>
  );
};

const S09: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/09" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1780])}>
        <Etiket t={t} bas={K(1, "LDL")} capa={[640, 540]} konum={[930, 810]} metin="LDL PARTICLES" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "fatty buildups")} capa={[720, 440]} konum={[850, 150]} metin="FATTY BUILDUPS" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "cholesterol")} satirlar={s.meta.baslik!.satirlar} x={1140} y={240} boyut={120} />
      <Not t={t} bas={K(1, "bad")} metin="Often called the “bad” kind" x={1146} y={460} boyut={40} agirlik={800} renk={RENK.mercan} />
      <Not t={t} bas={K(2, "raise the chance")} metin="Buildups raise the chance of" x={1146} y={640} boyut={36} />
      <Riskli t={t} bas={K(2, "heart attack")} x={1146} y={710} metin="HEART ATTACK" />
      <Riskli t={t} bas={K(2, "stroke")} x={1146} y={815} metin="STROKE" />
    </>
  );
};

export default S09;
