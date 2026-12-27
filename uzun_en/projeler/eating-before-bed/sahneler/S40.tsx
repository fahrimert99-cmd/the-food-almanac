// Sahne 40 — bölüm kartı: gece düşük kan şekeri (PART 5).
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/42", kirp: [60, 50, 1000, 755] },
  { gorsel: "tam/41", kirp: [120, 310, 760, 790] },
  { gorsel: "tam/44", kirp: [450, 140, 1450, 890] },
];

const S40: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "without food"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, opacity: al }}>
        <Hap metin="NO FOOD AT BEDTIME: RISKY FOR SOME" renk={RENK.mercan} />
      </div>
    </>
  );
};

export default S40;
