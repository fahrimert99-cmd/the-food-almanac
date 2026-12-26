// Sahne 31 — bölüm kartı: "Not every study agrees" (PART 5).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/32", kirp: [0, 40, 1240, 970] },
  { gorsel: "tam/33", kirp: [870, 220, 1790, 910] },
  { gorsel: "tam/36", kirp: [40, 110, 1160, 950] },
];

const S31: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "pool many apple studies"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al,
        background: RENK.kagitAcik, border: `3px solid ${RENK.yesil}`, borderRadius: 999, padding: "12px 30px", whiteSpace: "nowrap",
        fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 1.5, color: RENK.murekkep }}>MANY APPLE STUDIES, POOLED</div>
    </>
  );
};

export default S31;
