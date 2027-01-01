// Sahne 10 — bölüm kartı: FDA önerisi (PART 2).
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/12", kirp: [140, 140, 1300, 1010] },
  { gorsel: "tam/14", kirp: [330, 60, 1590, 1005] },
  { gorsel: "tam/16", kirp: [320, 150, 1560, 1080] },
];

const S10: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "surprisingly plain"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%" }}>
        <Hap metin="SURPRISINGLY PLAIN" renk={RENK.yesil} boyut={34} />
      </div>
    </>
  );
};

export default S10;
