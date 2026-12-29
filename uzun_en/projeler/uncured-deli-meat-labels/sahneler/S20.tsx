import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

// Sahne 20 — bölüm kartı: işlenmiş et ne yapar. 23'ten kırpım kadranı dışarıda bırakır.
const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/21", kirp: [320, 240, 1360, 1020] },
  { gorsel: "tam/23", kirp: [260, 255, 800, 660] },
];

const S20: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(2, "safety step"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al,
        display: "flex", alignItems: "center", gap: 14, whiteSpace: "nowrap", background: RENK.kagitAcik,
        border: `3px solid ${RENK.altin}`, borderRadius: 999, padding: "10px 28px 10px 18px", fontFamily: INTER, fontWeight: 800,
        fontSize: 28, letterSpacing: 1.5, color: RENK.murekkep }}>
        <span style={{ width: 20, height: 20, borderRadius: "50%", background: RENK.altin }} />
        LATER: A SAFETY STEP AFTER 65
      </div>
    </>
  );
};
export default S20;
