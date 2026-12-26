// Sahne 27 — bölüm kartı: elma pektini (PART 4).
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/28", kirp: [100, 100, 1020, 940] },
  { gorsel: "tam/29", kirp: [440, 160, 1460, 925] },
];

const S27: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "medicine"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 820, display: "flex", transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al }}>
        <Hap metin="LATER: ONE MEDICINE TO KNOW" renk={RENK.mercan} />
      </div>
    </>
  );
};

export default S27;
