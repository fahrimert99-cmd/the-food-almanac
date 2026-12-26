// Sahne 22 — bölüm kartı: yaşlı yetişkinler (PART 3).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/23", kirp: [650, 440, 1370, 980] },
  { gorsel: "tam/25", kirp: [0, 0, 1040, 780] },
  { gorsel: "tam/26", kirp: [640, 580, 1280, 1060] },
];

const S22: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(2, "high blood pressure"), 0.5);
  const [so, ao] = pop(t, K(2, "more common"), 0.5);
  const hap: React.CSSProperties = {
    whiteSpace: "nowrap", background: RENK.kagitAcik, borderRadius: 999, padding: "10px 26px",
    fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 1.5, color: RENK.murekkep,
    boxShadow: "0 8px 22px rgba(48,40,34,0.14)",
  };
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, display: "flex", gap: 16 }}>
        <div style={{ ...hap, border: `3px solid ${RENK.mercan}`, transform: `scale(${sc})`, opacity: al }}>HIGH BLOOD PRESSURE</div>
        <div style={{ ...hap, border: `3px solid ${RENK.altin}`, transform: `scale(${so})`, opacity: ao }}>MORE COMMON WITH AGE</div>
      </div>
    </>
  );
};

export default S22;
