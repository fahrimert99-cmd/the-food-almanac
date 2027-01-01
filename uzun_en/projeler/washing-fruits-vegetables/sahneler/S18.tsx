// Sahne 18 — bölüm kartı: "Vinegar against germs" (PART 3).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/19", kirp: [180, 420, 700, 810] },
  { gorsel: "tam/21", kirp: [1250, 370, 1830, 805] },
  { gorsel: "tam/24", kirp: [120, 150, 1160, 930] },
];

const S18: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const haplar = [
    { bas: K(0, "Plain water"), metin: "WATER: OFFICIAL ADVICE", renk: RENK.lacivert },
    { bas: K(1, "vinegar"), metin: "VINEGAR?", renk: RENK.altin },
    { bas: K(2, "mixed"), metin: "MIXED RESEARCH", renk: RENK.mercan },
  ];
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 810, display: "flex", gap: 16 }}>
        {haplar.map((h) => {
          const [sc, al] = pop(t, h.bas, 0.5);
          return (
            <div key={h.metin} style={{ transform: `scale(${sc})`, opacity: al, display: "flex", alignItems: "center", gap: 10,
              whiteSpace: "nowrap", background: RENK.kagitAcik, border: `3px solid ${h.renk}`, borderRadius: 999,
              padding: "10px 20px 10px 14px", fontFamily: INTER, fontWeight: 800, fontSize: 24, letterSpacing: 1,
              color: RENK.murekkep, boxShadow: "0 8px 22px rgba(48,40,34,0.14)" }}>
              <span style={{ width: 16, height: 16, borderRadius: "50%", background: h.renk }} />
              {h.metin}
            </div>
          );
        })}
      </div>
    </>
  );
};

export default S18;
