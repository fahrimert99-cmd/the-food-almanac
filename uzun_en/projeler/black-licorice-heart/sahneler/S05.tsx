// Sahne 5 — bölüm kartı: tatlı kök (PART 1).
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/06", kirp: [90, 200, 1090, 950] },
  { gorsel: "tam/08", kirp: [110, 140, 1070, 860] },
  { gorsel: "tam/07", kirp: [140, 130, 1100, 850] },
];

const S05: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "surprisingly powerful"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 780, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%" }}>
        <Hap metin="A POWERFUL COMPOUND" renk={RENK.altin} boyut={32} />
      </div>
    </>
  );
};

export default S05;
