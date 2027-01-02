// Sahne 26 — bölüm kartı: doz (PART 4).
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/27", kirp: [1000, 300, 1840, 930] },
  { gorsel: "tam/28", kirp: [920, 400, 1560, 880] },
  { gorsel: "tam/29", kirp: [60, 240, 1000, 945] },
];

const S26: React.FC<SP> = ({ t, s }) => {
  const [sc, al] = pop(t, kelimeZamani(s)(1, "same for everyone"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al }}>
        <Hap metin="SAME FOR EVERYONE?" renk={RENK.altin} boyut={30} />
      </div>
    </>
  );
};

export default S26;
