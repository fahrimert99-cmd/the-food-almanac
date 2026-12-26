// Sahne 12 — bölüm kartı: "The two-apple trial" (PART 2).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

// bölümden kusursuz 4:3 kırpımlar (13: duvardaki resim dışarıda)
const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/13", kirp: [340, 410, 960, 875] },
  { gorsel: "tam/14", kirp: [130, 430, 1170, 1210] },
];

const S12: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const ogeler = [
    { bas: K(2, "University"), metin: "UNIVERSITY OF READING", renk: RENK.koyuYesil },
    { bas: K(2, "colleagues"), metin: "WITH ITALIAN COLLEAGUES", renk: RENK.altin },
  ];
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 780, display: "flex", gap: 20 }}>
        {ogeler.map((o) => {
          const [sc, al] = pop(t, o.bas, 0.5);
          return (
            <div key={o.metin} style={{ transform: `scale(${sc})`, opacity: al, whiteSpace: "nowrap", background: "#FCF8EC",
              border: `3px solid ${o.renk}`, borderRadius: 999, padding: "10px 28px", fontFamily: INTER, fontWeight: 800,
              fontSize: 28, letterSpacing: 1.5, color: RENK.lacivert }}>{o.metin}</div>
          );
        })}
      </div>
    </>
  );
};

export default S12;
