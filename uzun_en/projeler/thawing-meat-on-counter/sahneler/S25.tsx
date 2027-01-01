// Sahne 25 — bölüm kartı: yaşla birlikte risk (PART 3).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/26", kirp: [120, 20, 1280, 890] },
  { gorsel: "tam/29", kirp: [480, 230, 1600, 1070] },
  { gorsel: "tam/28", kirp: [250, 250, 1250, 1000] },
];

const S25: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const HAPLAR = [
    { bas: K(0, "brief"), metin: "YOUNGER: OFTEN BRIEF", renk: RENK.yesil },
    { bas: K(1, "With age"), metin: "WITH AGE: HIGHER STAKES", renk: RENK.mercan },
  ];
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, display: "flex", gap: 18 }}>
        {HAPLAR.map((h) => {
          const [sc, al] = pop(t, h.bas, 0.5);
          return (
            <div key={h.metin} style={{ transform: `scale(${sc})`, opacity: al, whiteSpace: "nowrap", background: RENK.kagitAcik,
              border: `3px solid ${h.renk}`, borderRadius: 999, padding: "10px 24px", fontFamily: INTER, fontWeight: 800,
              fontSize: 26, letterSpacing: 1, color: RENK.murekkep }}>{h.metin}</div>
          );
        })}
      </div>
    </>
  );
};

export default S25;
