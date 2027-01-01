// Sahne 49 — bölüm kartı: basit yıkama rutini (PART 7).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/50", kirp: [340, 245, 740, 545] },
  { gorsel: "tam/51", kirp: [480, 340, 1160, 850] },
  { gorsel: "tam/53", kirp: [140, 180, 1000, 825] },
];

const S49: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "no special products"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%",
        display: "flex", alignItems: "center", gap: 14, whiteSpace: "nowrap", background: RENK.kagitAcik,
        border: `3px solid ${RENK.yesil}`, borderRadius: 999, padding: "12px 30px 12px 22px", fontFamily: INTER, fontWeight: 800,
        fontSize: 30, letterSpacing: 2, color: RENK.murekkep, boxShadow: "0 8px 22px rgba(48,40,34,0.14)" }}>
        <span style={{ width: 20, height: 20, borderRadius: "50%", background: RENK.yesil }} />
        NO SPECIAL PRODUCTS
      </div>
    </>
  );
};

export default S49;
