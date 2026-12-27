// Sahne 28 — bölüm kartı: geç yemek ve reflü (PART 4).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

// 31'den yalnız tabak ve yastık (saatin rakamları dışarıda); 29'da duvar prizi dışarıda
const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/31", kirp: [60, 130, 840, 715] },
  { gorsel: "tam/29", kirp: [40, 240, 1060, 1005] },
  { gorsel: "tam/32", kirp: [1340, 55, 1840, 430] },
];

const S28: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "heartburn"), 0.5);
  const [s2, a2] = pop(t, K(0, "lie down"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, display: "flex", alignItems: "center", gap: 18, fontFamily: INTER,
        fontWeight: 800, fontSize: 30, letterSpacing: 2, color: RENK.murekkep, whiteSpace: "nowrap" }}>
        <div style={{ transform: `scale(${sc})`, opacity: al, background: RENK.kagitAcik, border: `3px solid ${RENK.mercan}`,
          borderRadius: 999, padding: "10px 28px" }}>HEARTBURN</div>
        <div style={{ transform: `scale(${s2})`, opacity: a2, color: RENK.gri }}>WHEN LYING DOWN</div>
      </div>
    </>
  );
};

export default S28;
