// Sahne 26 — bölüm kartı: akrilamid ve kanser (PART 4).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/27", kirp: [520, 230, 1480, 950] },
  { gorsel: "tam/28", kirp: [380, 160, 1500, 1000] },
  { gorsel: "tam/29", kirp: [60, 120, 1060, 870] },
];

const S26: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "mean for people"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al,
        background: RENK.kagitAcik, border: `3px solid ${RENK.mercan}`, borderRadius: 999, padding: "12px 34px", fontFamily: INTER,
        fontWeight: 800, fontSize: 32, color: RENK.lacivert, whiteSpace: "nowrap" }}>WHAT DOES IT MEAN FOR PEOPLE?</div>
    </>
  );
};

export default S26;
