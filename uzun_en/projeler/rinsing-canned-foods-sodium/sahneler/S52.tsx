// Sahne 52 — özet kartı (çok kısa).
import React from "react";
import { BolumKarti, SP, kelimeZamani, Hap, RENK, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/53", kirp: [300, 200, 1180, 860] },
  { gorsel: "tam/54", kirp: [700, 250, 1500, 850] },
  { gorsel: "tam/55", kirp: [440, 170, 1520, 980] },
];

const S52: React.FC<SP> = ({ t, s }) => {
  const [sc, al] = pop(t, kelimeZamani(s)(0, "recap"), 0.45);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, transform: `scale(${sc})`, opacity: al }}>
        <Hap metin="LET'S RECAP" renk={RENK.altin} boyut={32} />
      </div>
    </>
  );
};

export default S52;
