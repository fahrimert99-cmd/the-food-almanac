// Sahne 29 — bölüm kartı: öğütülmüş, bütün ya da yağ (PART 4).
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/30", kirp: [380, 150, 1540, 1020] },
  { gorsel: "tam/33", kirp: [160, 260, 1120, 980] },
  { gorsel: "tam/34", kirp: [560, 160, 1540, 895] },
];

const S29: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(2, "same spoonful"), 0.5);
  const [sc2, al2] = pop(t, K(2, "depending on how"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ transform: `scale(${sc})`, opacity: al }}><Hap metin="SAME SPOONFUL" renk={RENK.altin} /></div>
        <div style={{ transform: `scale(${sc2})`, opacity: al2 }}><Hap metin="DIFFERENT PREPARATION" renk={RENK.mercan} /></div>
      </div>
    </>
  );
};

export default S29;
