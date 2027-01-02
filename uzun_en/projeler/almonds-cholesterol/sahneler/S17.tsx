// Sahne 17 — bölüm kartı: badem ve muffin.
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/18", kirp: [620, 370, 1480, 1015] },
  { gorsel: "tam/20", kirp: [190, 150, 970, 735] },
  { gorsel: "tam/19", kirp: [200, 380, 1000, 980] },
];

const S17: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "controlled"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al,
        display: "flex", alignItems: "center", gap: 14, background: RENK.kagitAcik, border: `3px solid ${RENK.yesil}`,
        borderRadius: 999, padding: "12px 30px 12px 20px", fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 2,
        color: RENK.murekkep, boxShadow: "0 8px 22px rgba(48,40,34,0.14)" }}>
        <span style={{ width: 20, height: 20, borderRadius: "50%", background: RENK.yesil }} />
        CONTROLLED FOOD INTAKE
      </div>
    </>
  );
};

export default S17;
