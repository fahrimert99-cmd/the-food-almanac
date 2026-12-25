// Sahne 23 — bölüm kartı: yakından bir diz çalışması.
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/24", kirp: [150, 140, 950, 740] },
  { gorsel: "tam/26", kirp: [80, 60, 1060, 795] },
  { gorsel: "tam/28", kirp: [170, 180, 930, 750] },
];

const S23: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "knee trial"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al,
        display: "flex", alignItems: "center", gap: 14, whiteSpace: "nowrap", background: RENK.kagitAcik, border: `3px solid ${RENK.altin}`,
        borderRadius: 999, padding: "10px 28px 10px 20px", fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 1.5, color: RENK.murekkep }}>
        <span style={{ width: 18, height: 18, borderRadius: "50%", background: RENK.altin }} />
        HOW BIG IS THE EFFECT?
      </div>
    </>
  );
};

export default S23;
