// Sahne 39 — bölüm kartı: "A link is not a cause" (PART 6).
import React from "react";
import { BolumKarti, INTER, RENK, SP, kelimeZamani, pop } from "../kutuphane";

// Kart görselleri: 38, 40, 41'den kusursuz kırpımlar
const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/38", kirp: [40, 130, 1240, 1030] },
  { gorsel: "tam/40", kirp: [60, 130, 1060, 880] },
  { gorsel: "tam/41", kirp: [400, 120, 1520, 960] },
];

const S39: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const oge = [
    { bas: K(3, "two things"), metin: "TRAVEL TOGETHER", renk: RENK.yesil },
    { bas: K(3, "not why"), metin: "NOT WHY", renk: RENK.mercan },
  ];
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 852, display: "flex", gap: 22 }}>
        {oge.map((o) => {
          const [sc, al] = pop(t, o.bas, 0.5);
          return (
            <div key={o.metin} style={{ transform: `scale(${sc})`, opacity: al, background: RENK.kagitAcik, border: `3px solid ${o.renk}`,
              borderRadius: 999, padding: "10px 28px", fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 1.5,
              color: RENK.murekkep }}>{o.metin}</div>
          );
        })}
      </div>
    </>
  );
};

export default S39;
