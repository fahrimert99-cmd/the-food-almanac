// Sahne 49 — bölüm kartı: diş, alerji, böbrek (PART 8).
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

// 4:3 kırpımlar: badem + gözlük, kavanoz, su + badem tabağı
const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/50", kirp: [220, 300, 1060, 930] },
  { gorsel: "tam/53", kirp: [250, 480, 810, 900] },
  { gorsel: "tam/54", kirp: [880, 620, 1400, 1010] },
];

const S49: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "before you buy"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 770, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%" }}>
        <Hap metin="BEFORE YOU BUY A BIG BAG" renk={RENK.altin} boyut={28} />
      </div>
    </>
  );
};

export default S49;
