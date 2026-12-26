// Sahne 11 — bölüm kartı: "Coffee versus caffeine".
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/12", kirp: [260, 390, 900, 870] },
  { gorsel: "tam/12", kirp: [875, 180, 1775, 855] },
];

const S11: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const ogeler = [
    { bas: K(1, "cup of coffee"), metin: "COFFEE" },
    { bas: K(1, "same way"), metin: "≠" },
    { bas: K(1, "caffeine pill"), metin: "CAFFEINE PILL" },
  ];
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, display: "flex", alignItems: "center", gap: 18 }}>
        {ogeler.map((o) => {
          const [sc, al] = pop(t, o.bas, 0.5);
          return (
            <div key={o.metin} style={{ transform: `scale(${sc})`, opacity: al, whiteSpace: "nowrap", fontFamily: INTER, fontWeight: 800,
              fontSize: o.metin === "≠" ? 56 : 28, letterSpacing: 1.5, color: o.metin === "≠" ? RENK.mercan : RENK.murekkep,
              ...(o.metin === "≠" ? {} : { background: RENK.kagitAcik, border: `3px solid ${RENK.lacivert}`, borderRadius: 999, padding: "10px 26px" }) }}>
              {o.metin}
            </div>
          );
        })}
      </div>
    </>
  );
};

export default S11;
