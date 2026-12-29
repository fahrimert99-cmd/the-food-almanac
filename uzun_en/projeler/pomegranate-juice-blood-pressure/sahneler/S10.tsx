// Sahne 10 — bölüm kartı: "From one glass to 14 trials" (PART 2).
import React from "react";
import { BolumKarti, Hap, SP, RENK, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/19", kirp: [230, 180, 1030, 780] },
  { gorsel: "tam/17", kirp: [240, 330, 1140, 1005] },
  { gorsel: "tam/16", kirp: [700, 140, 1700, 890] },
];

const S10: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [s2, a2] = pop(t, K(0, "twenty years"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, display: "flex", gap: 18 }}>
        <div style={{ transform: `scale(${s2})`, opacity: a2 }}><Hap metin="20+ YEARS AGO" renk={RENK.altin} boyut={30} /></div>
      </div>
    </>
  );
};

export default S10;
