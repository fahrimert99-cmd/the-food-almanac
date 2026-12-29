// Sahne 33 — bölüm kartı: meyve suyu ve meyve (PART 5).
import React from "react";
import { BolumKarti, SP, kelimeZamani, pop, INTER, RENK } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/34", kirp: [60, 130, 1180, 970] },
  { gorsel: "tam/37", kirp: [600, 260, 1640, 1040] },
  { gorsel: "tam/35", kirp: [110, 200, 1110, 950] },
];

const S33: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "what else"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al,
        background: RENK.kagitAcik, border: `3px solid ${RENK.mercan}`, borderRadius: 999, padding: "12px 32px",
        fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 2, color: RENK.murekkep }}>
        WHAT ELSE IS IN IT?
      </div>
    </>
  );
};

export default S33;
