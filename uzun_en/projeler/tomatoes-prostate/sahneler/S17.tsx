// Sahne 17 — bölüm kartı: "When studies are pooled" (PART 2).
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/18", kirp: [260, 450, 1060, 1050] },
  { gorsel: "tam/20", kirp: [100, 250, 1060, 970] },
  { gorsel: "tam/21", kirp: [200, 150, 1160, 870] },
];

const S17: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "pool many"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%" }}>
        <Hap metin="MANY STUDIES, TOGETHER" renk={RENK.altin} boyut={30} />
      </div>
    </>
  );
};

export default S17;
