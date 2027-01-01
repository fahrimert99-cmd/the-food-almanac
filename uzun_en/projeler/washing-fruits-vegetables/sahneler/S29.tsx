// Sahne 29 — bölüm kartı: karbonat ve elma çalışması (PART 4).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/30", kirp: [760, 350, 1760, 1100] },
  { gorsel: "tam/31", kirp: [90, 250, 770, 760] },
  { gorsel: "tam/32", kirp: [120, 180, 1240, 1020] },
];

const S29: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(2, "what it actually measured"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 820, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al,
        background: RENK.kagitAcik, border: `3px solid ${RENK.koyuYesil}`, borderRadius: 999, padding: "10px 28px", fontFamily: INTER,
        fontWeight: 800, fontSize: 28, letterSpacing: 1.5, color: RENK.lacivert, whiteSpace: "nowrap" }}>WHAT DID IT MEASURE?</div>
    </>
  );
};

export default S29;
