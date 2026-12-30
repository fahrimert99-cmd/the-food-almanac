// Sahne 19 — bölüm kartı: Cheese and fruit (PART 3).
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/20", kirp: [520, 150, 1400, 810] },
  { gorsel: "tam/24", kirp: [320, 180, 1000, 690] },
  { gorsel: "tam/21", kirp: [100, 80, 860, 650] },
];

const S19: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "one cheese shape"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al }}>
        <Hap metin="ONE CHEESE SHAPE: NO TRIMMING" renk={RENK.mercan} boyut={30} />
      </div>
    </>
  );
};

export default S19;
