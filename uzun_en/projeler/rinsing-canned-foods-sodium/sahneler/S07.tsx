// Sahne 7 — bölüm kartı: "Drain, rinse, measure" (PART 1).
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/08", kirp: [65, 375, 495, 697] },
  { gorsel: "tam/09", kirp: [200, 150, 840, 630] },
  { gorsel: "tam/11", kirp: [60, 140, 1100, 920] },
];

const S07: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "university"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al }}>
        <Hap metin="UNIVERSITY TEST · UNITED STATES" renk={RENK.altin} />
      </div>
    </>
  );
};

export default S07;
