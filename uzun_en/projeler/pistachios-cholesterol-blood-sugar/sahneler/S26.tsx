// Sahne 26 — bölüm kartı: kan şekeri (PART 3).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/27", kirp: [100, 140, 1000, 815] },
  { gorsel: "tam/28", kirp: [390, 230, 1510, 1070] },
  { gorsel: "tam/34", kirp: [10, 140, 1010, 890] },
];

const S26: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "more complicated"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al,
        display: "flex", alignItems: "center", gap: 14, whiteSpace: "nowrap", background: RENK.kagitAcik, border: `3px solid ${RENK.altin}`,
        borderRadius: 999, padding: "10px 28px 10px 20px", fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 2,
        color: RENK.lacivert }}>
        <span style={{ width: 18, height: 18, borderRadius: "50%", background: RENK.altin }} />
        MORE COMPLICATED
      </div>
    </>
  );
};

export default S26;
