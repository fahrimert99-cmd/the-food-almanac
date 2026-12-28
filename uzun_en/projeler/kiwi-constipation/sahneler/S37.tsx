// Sahne 37 — bölüm kartı: kılavuz ne diyor (PART 5).
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/41", kirp: [600, 360, 1320, 900] },
  { gorsel: "tam/39", kirp: [280, 330, 800, 720] },
  { gorsel: "tam/42", kirp: [780, 200, 1740, 920] },
];

const S37: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const haplar = [
    { bas: K(0, "2025"), metin: "PUBLISHED 2025", renk: RENK.altin },
    { bas: K(0, "chronic constipation"), metin: "CHRONIC CONSTIPATION", renk: RENK.yesil },
  ];
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, display: "flex", gap: 20 }}>
        {haplar.map((h) => {
          const [sc, al] = pop(t, h.bas, 0.5);
          return (
            <div key={h.metin} style={{ opacity: al, transform: `scale(${sc})` }}>
              <Hap metin={h.metin} renk={h.renk} boyut={28} />
            </div>
          );
        })}
      </div>
    </>
  );
};

export default S37;
