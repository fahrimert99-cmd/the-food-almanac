// Sahne 11 — bölüm kartı: denemeler (PART 2).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/12", kirp: [80, 90, 1240, 960] },
  { gorsel: "tam/14", kirp: [700, 290, 1260, 710] },
  { gorsel: "tam/15", kirp: [60, 60, 1260, 960] },
];

const S11: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "including"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al,
        background: RENK.kagitAcik, border: `3px solid ${RENK.altin}`, borderRadius: 999, padding: "12px 30px", fontFamily: INTER,
        fontWeight: 800, fontSize: 28, letterSpacing: 1.5, color: RENK.murekkep, whiteSpace: "nowrap" }}>
        INCLUDING THE OPENING TRIAL
      </div>
    </>
  );
};

export default S11;
