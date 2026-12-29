// Sahne 10 — bölüm kartı: yeme penceresi (PART 2).
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/11", kirp: [100, 280, 900, 880] },
  { gorsel: "tam/12", kirp: [120, 150, 1000, 810] },
  { gorsel: "tam/16", kirp: [1000, 450, 1720, 990] },
];

const S10: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "older adults"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, transform: `scale(${sc})`, opacity: al }}>
        <Hap metin="OLDER ADULTS" renk={RENK.yesil} />
      </div>
    </>
  );
};

export default S10;
