// Sahne 44 — bölüm kartı: kolay değişimler.
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/47", kirp: [820, 420, 1580, 990] },
  { gorsel: "tam/49", kirp: [60, 90, 1140, 900] },
  { gorsel: "tam/48", kirp: [380, 80, 1540, 950] },
];

const S44: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "biggest difference"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 810, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%" }}>
        <Hap metin="BIGGEST DIFFERENCE FIRST" renk={RENK.altin} />
      </div>
    </>
  );
};

export default S44;
