// Sahne 56 — iki açık soru: süre (kum saati, solda) ve miktar (bardak, sağda).
import React from "react";
import { BaslikBlok, Etiket, Hap, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S56: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSure = K(0, "a couple"), tNet = K(1, "didn't clearly");
  const [s1, a1] = pop(t, tSure, 0.5);
  const [s2, a2] = pop(t, tNet, 0.5);
  const hap = (x: number, sc: number, al: number, metin: string) => (
    <div style={{ position: "absolute", left: x, top: 590, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
      <Hap metin={metin} renk={RENK.altin} />
    </div>
  );
  return (
    <>
      <Kamera gorsel="tam/56" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1840])} />
      <Ikon t={t} bas={K(0, "know")} ad="soru" x={270} y={220} boyut={110} zemin={RENK.altin} />
      <BaslikBlok t={t} bas={K(0, "whether")} satirlar={["DOES IT", "LAST?"]} x={270} y={350} boyut={100} hiza="orta" />
      {hap(270, s1, a1, "2+ MONTHS?")}
      <BaslikBlok t={t} bas={K(1, "more juice")} satirlar={["MORE", "JUICE?"]} x={1660} y={350} boyut={100} hiza="orta" />
      {hap(1660, s2, a2, "NOT CLEARLY BETTER")}
    </>
  );
};

export default S56;
