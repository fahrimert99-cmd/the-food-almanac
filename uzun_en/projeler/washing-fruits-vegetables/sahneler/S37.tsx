// Sahne 37 — bölüm kartı: "Beyond one apple" (PART 5).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/38", kirp: [960, 450, 1740, 1035] },
  { gorsel: "tam/40", kirp: [880, 270, 1760, 930] },
  { gorsel: "tam/43", kirp: [360, 120, 1560, 1020] },
];

const S37: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const ogeler = [
    { bas: K(1, "many studies"), metin: "MANY STUDIES", renk: RENK.yesil },
    { bas: K(1, "American produce"), metin: "U.S. PRODUCE", renk: RENK.altin },
  ];
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, display: "flex", gap: 22 }}>
        {ogeler.map((o) => {
          const [sc, al] = pop(t, o.bas, 0.5);
          return (
            <div key={o.metin} style={{ transform: `scale(${sc})`, opacity: al, whiteSpace: "nowrap", background: RENK.kagitAcik,
              border: `3px solid ${o.renk}`, borderRadius: 999, padding: "10px 28px", fontFamily: INTER, fontWeight: 800,
              fontSize: 28, letterSpacing: 1.5, color: RENK.murekkep, boxShadow: "0 8px 22px rgba(48,40,34,0.14)" }}>{o.metin}</div>
          );
        })}
      </div>
    </>
  );
};

export default S37;
