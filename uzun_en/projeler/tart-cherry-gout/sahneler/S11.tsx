// Sahne 11: bölüm kartı (PART 2).
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

// 4:3 kırpımlar; 12'de terazi kadranı dışarıda.
const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/14", kirp: [560, 240, 1400, 870] },
  { gorsel: "tam/13", kirp: [90, 220, 1050, 940] },
  { gorsel: "tam/12", kirp: [120, 130, 980, 775] },
];

const S11: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "early experiment"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al }}>
        <Hap metin="ONE EARLY EXPERIMENT" renk={RENK.altin} boyut={30} />
      </div>
    </>
  );
};

export default S11;
