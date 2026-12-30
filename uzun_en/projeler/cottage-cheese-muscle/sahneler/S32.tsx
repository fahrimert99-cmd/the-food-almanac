// Sahne 32 — bölüm kartı: "Strength comes first" (PART 4).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/34", kirp: [20, 90, 1000, 825] },
  { gorsel: "tam/35", kirp: [1000, 240, 1780, 825] },
  { gorsel: "tam/33", kirp: [250, 420, 920, 920] },
];

const S32: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const ogeler = [
    { bas: K(0, "food alone"), metin: "FOOD ALONE", renk: RENK.mercan },
    { bas: K(1, "using it"), metin: "USING THE MUSCLE", renk: RENK.yesil },
  ];
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, display: "flex", gap: 20 }}>
        {ogeler.map((o) => {
          const [sc, al] = pop(t, o.bas, 0.5);
          return (
            <div key={o.metin} style={{ transform: `scale(${sc})`, opacity: al, display: "flex", alignItems: "center", gap: 12,
              whiteSpace: "nowrap", background: RENK.kagitAcik, border: `3px solid ${o.renk}`, borderRadius: 999,
              padding: "10px 26px 10px 18px", fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 1.5, color: RENK.murekkep }}>
              <span style={{ width: 20, height: 20, borderRadius: "50%", background: o.renk }} />
              {o.metin}
            </div>
          );
        })}
      </div>
    </>
  );
};

export default S32;
