// Sahne 24 — bölüm kartı: kontrollü beslenme denemesi.
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/25", kirp: [1200, 260, 1880, 770] },
  { gorsel: "tam/28", kirp: [60, 220, 660, 670] },
  { gorsel: "tam/27", kirp: [480, 440, 1260, 1025] },
];

const S24: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const ogeler = [
    { bas: K(0, "22 adults"), metin: "22 ADULTS", renk: RENK.altin },
    { bas: K(0, "carefully controlled"), metin: "CONTROLLED DIETS", renk: RENK.yesil },
  ];
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, display: "flex", gap: 24 }}>
        {ogeler.map((o) => {
          const [sc, al] = pop(t, o.bas, 0.5);
          return (
            <div key={o.metin} style={{ transform: `scale(${sc})`, opacity: al }}>
              <Hap metin={o.metin} renk={o.renk} boyut={30} />
            </div>
          );
        })}
      </div>
    </>
  );
};

export default S24;
