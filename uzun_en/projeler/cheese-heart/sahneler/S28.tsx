// Sahne 28 — bölüm kartı: "Heart disease in real life" (PART 4).
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/29", kirp: [0, 130, 1000, 880] },
  { gorsel: "tam/33", kirp: [1000, 270, 1780, 855] },
  { gorsel: "tam/34", kirp: [130, 220, 950, 835] },
];

const S28: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const ogeler = [
    { bas: K(1, "heart attacks"), metin: "HEART ATTACKS" },
    { bas: K(1, "strokes"), metin: "STROKES" },
  ];
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, display: "flex", gap: 22 }}>
        {ogeler.map((o) => {
          const [sc, al] = pop(t, o.bas, 0.5);
          return (
            <div key={o.metin} style={{ transform: `scale(${sc})`, opacity: al }}>
              <Hap metin={o.metin} renk={RENK.mercan} />
            </div>
          );
        })}
      </div>
    </>
  );
};

export default S28;
