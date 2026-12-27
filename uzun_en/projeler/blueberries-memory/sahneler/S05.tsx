// Sahne 5 — bölüm kartı: "What is in the berry" (PART 1).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/06", kirp: [180, 160, 1140, 880] },
  { gorsel: "tam/07", kirp: [140, 250, 1180, 1030] },
  { gorsel: "tam/04", kirp: [420, 150, 1540, 990] },
];

const S05: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const ogeler = [
    { bas: K(0, "mostly water"), metin: "MOSTLY WATER", renk: RENK.lacivert },
    { bas: K(1, "84"), metin: "≈ 84 CALORIES", renk: RENK.altin },
    { bas: K(1, "color"), metin: "LOTS OF COLOR", renk: "#5B3A7A" },
  ];
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, display: "flex", gap: 18 }}>
        {ogeler.map((o) => {
          const [sc, al] = pop(t, o.bas, 0.5);
          return (
            <div key={o.metin} style={{ transform: `scale(${sc})`, opacity: al, display: "flex", alignItems: "center", gap: 12,
              whiteSpace: "nowrap", background: RENK.kagitAcik, border: `3px solid ${o.renk}`, borderRadius: 999,
              padding: "10px 24px 10px 18px", fontFamily: INTER, fontWeight: 800, fontSize: 28, color: RENK.murekkep,
              boxShadow: "0 8px 22px rgba(48,40,34,0.14)" }}>
              <span style={{ width: 20, height: 20, borderRadius: "50%", background: o.renk }} />
              {o.metin}
            </div>
          );
        })}
      </div>
    </>
  );
};

export default S05;
