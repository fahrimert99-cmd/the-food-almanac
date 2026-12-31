// Sahne 33 — bölüm kartı: şeker, çay ve etiketler (PART 5).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/34", kirp: [140, 180, 1100, 900] },
  { gorsel: "tam/36", kirp: [960, 260, 1800, 890] },
  { gorsel: "tam/37", kirp: [100, 200, 1060, 920] },
];

const S33: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "not the same thing"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al,
        background: RENK.kagitAcik, border: `3px solid ${RENK.mercan}`, borderRadius: 999, padding: "10px 28px", fontFamily: INTER,
        fontWeight: 800, fontSize: 30, letterSpacing: 1.5, color: RENK.lacivert, whiteSpace: "nowrap" }}>BLACK CANDY ≠ LICORICE</div>
    </>
  );
};

export default S33;
