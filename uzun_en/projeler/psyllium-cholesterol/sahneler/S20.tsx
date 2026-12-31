// Sahne 20 — bölüm kartı: "The bile connection" (PART 3).
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/21", kirp: [120, 250, 1080, 970] },
  { gorsel: "tam/22", kirp: [80, 90, 1100, 855] },
  { gorsel: "tam/24", kirp: [1060, 440, 1780, 980] },
];

const S20: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "bile"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al }}>
        <Hap metin="THE ANSWER: BILE" renk={RENK.altin} boyut={32} />
      </div>
    </>
  );
};

export default S20;
