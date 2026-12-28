// Sahne 9 — bölüm kartı: kivi, kuru erik, psyllium (PART 1).
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/11", kirp: [110, 270, 630, 660] },
  { gorsel: "tam/11", kirp: [696, 270, 1216, 660] },
  { gorsel: "tam/11", kirp: [1270, 235, 1810, 640] },
];

const S09: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "United States"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al }}>
        <Hap metin="A HEAD-TO-HEAD TEST · USA" renk={RENK.yesil} boyut={32} />
      </div>
    </>
  );
};

export default S09;
