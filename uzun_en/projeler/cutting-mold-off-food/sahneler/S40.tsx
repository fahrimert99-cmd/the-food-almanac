import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

// Bölüm kartı: iki tuzak (koklama, pişirme).
const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/41", kirp: [0, 130, 1100, 955] },
  { gorsel: "tam/42", kirp: [100, 260, 1060, 980] },
  { gorsel: "tam/43", kirp: [220, 270, 1100, 930] },
];

const S40: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const ogeler = [
    { bas: K(1, "your nose"), metin: "YOUR NOSE", renk: RENK.mercan },
    { bas: K(1, "your stove"), metin: "YOUR STOVE", renk: RENK.altin },
  ];
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, display: "flex", gap: 24 }}>
        {ogeler.map((o) => {
          const [sc, al] = pop(t, o.bas, 0.5);
          return (
            <div key={o.metin} style={{ transform: `scale(${sc})`, opacity: al, whiteSpace: "nowrap", background: RENK.kagitAcik,
              border: `3px solid ${o.renk}`, borderRadius: 999, padding: "10px 30px", fontFamily: INTER, fontWeight: 800, fontSize: 28,
              letterSpacing: 1.5, color: RENK.murekkep, boxShadow: "0 8px 22px rgba(48,40,34,0.14)" }}>{o.metin}</div>
          );
        })}
      </div>
    </>
  );
};

export default S40;
