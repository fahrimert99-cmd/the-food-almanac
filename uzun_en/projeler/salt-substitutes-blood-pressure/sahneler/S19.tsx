// Sahne 19 — bölüm kartı: "Does it hold up?" (PART 3).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/20", kirp: [1080, 440, 1760, 950] },
  { gorsel: "tam/23", kirp: [40, 360, 840, 960] },
  { gorsel: "tam/24", kirp: [1100, 300, 1700, 750] },
];

const S19: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "rarely"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al,
        display: "flex", alignItems: "center", gap: 12, whiteSpace: "nowrap", background: RENK.kagitAcik, border: `3px solid ${RENK.altin}`,
        borderRadius: 999, padding: "10px 28px 10px 18px", fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 1.5, color: RENK.murekkep }}>
        <span style={{ width: 20, height: 20, borderRadius: "50%", background: RENK.altin }} />
        ONE TRIAL IS RARELY ENOUGH
      </div>
    </>
  );
};

export default S19;
