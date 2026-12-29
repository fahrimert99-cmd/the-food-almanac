// Sahne 55 — kapanış kartı: abone ol çağrısı.
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/48", kirp: [380, 180, 1500, 1020] },
  { gorsel: "tam/10", kirp: [360, 40, 1680, 1030] },
  { gorsel: "tam/46", kirp: [360, 120, 1560, 1020] },
];

const S55: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "subscribe"), 0.5);
  const hap = (renk: string): React.CSSProperties => ({
    display: "flex", alignItems: "center", gap: 14, whiteSpace: "nowrap", background: RENK.kagitAcik,
    border: `3px solid ${renk}`, borderRadius: 999, padding: "12px 30px", fontFamily: INTER, fontWeight: 800,
    fontSize: 30, letterSpacing: 2, color: RENK.murekkep, boxShadow: "0 8px 22px rgba(48,40,34,0.14)",
  });
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, display: "flex", gap: 22 }}>
        <div style={{ ...hap(RENK.mercan), background: RENK.mercan, color: "#fff", opacity: al, transform: `scale(${sc})` }}>
          SUBSCRIBE
        </div>
      </div>
    </>
  );
};

export default S55;
