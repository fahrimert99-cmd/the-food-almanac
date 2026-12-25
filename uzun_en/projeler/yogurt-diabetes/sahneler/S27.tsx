// Sahne 27 — bölüm kartı: 2024 FDA kararı (PART 4).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/28", kirp: [200, 100, 1160, 820] },
  { gorsel: "tam/30", kirp: [300, 20, 1620, 1010] },
  { gorsel: "tam/31", kirp: [1100, 280, 1820, 820] },
];

const S27: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "health claim"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al,
        background: RENK.kagitAcik, border: `3px solid ${RENK.koyuYesil}`, borderRadius: 999, padding: "12px 30px", fontFamily: INTER,
        fontWeight: 800, fontSize: 28, letterSpacing: 1.5, color: RENK.murekkep, whiteSpace: "nowrap" }}>HOW DID YOGURT GET IT?</div>
    </>
  );
};

export default S27;
