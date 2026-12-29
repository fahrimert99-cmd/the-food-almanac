// Sahne 47 — bölüm kartı: iki ayrı tavsiye (PART 7).
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/48", kirp: [470, 200, 1450, 935] },
  { gorsel: "tam/49", kirp: [90, 140, 970, 800] },
  { gorsel: "tam/50", kirp: [100, 150, 1100, 900] },
];

const S47: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "hear both"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%" }}>
        <Hap metin="HEAR BOTH" renk={RENK.altin} boyut={32} />
      </div>
    </>
  );
};

export default S47;
