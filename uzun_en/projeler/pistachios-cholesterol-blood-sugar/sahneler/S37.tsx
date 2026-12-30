// Sahne 37 — bölüm kartı: yatmadan önce atıştırma denemesi (PART 4).
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/39", kirp: [130, 260, 1010, 920] },
  { gorsel: "tam/40", kirp: [180, 310, 900, 850] },
];

const S37: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "careful test"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={[...GORSELLER, { gorsel: "tam/38", kirp: [820, 180, 1640, 795] }]} />
      <div style={{ position: "absolute", left: 140, top: 800, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%" }}>
        <Hap metin="A CAREFUL TEST" renk={RENK.yesil} boyut={30} />
      </div>
    </>
  );
};

export default S37;
