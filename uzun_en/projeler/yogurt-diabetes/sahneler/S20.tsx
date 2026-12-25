// Sahne 20 — bölüm kartı: "Linked is not proven" (PART 3).
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/21", kirp: [960, 430, 1440, 790] },
  { gorsel: "tam/22", kirp: [1040, 180, 1560, 570] },
  { gorsel: "tam/23", kirp: [240, 320, 840, 770] },
];

const S20: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(2, "randomized trials"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al }}>
        <Hap metin="HARVARD TEAM: RANDOMIZED TRIALS" renk={RENK.yesil} boyut={28} />
      </div>
    </>
  );
};

export default S20;
