// Sahne 6: bölüm kartı "Does it detox you?" (PART 1).
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/07", kirp: [130, 100, 1130, 850] },
  { gorsel: "tam/09", kirp: [110, 190, 1130, 955] },
  { gorsel: "tam/10", kirp: [440, 140, 1480, 920] },
];

const S06: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const haplar = [
    { bas: K(0, "flushes out toxins"), metin: "FLUSHES TOXINS?" },
    { bas: K(0, "cleans your liver"), metin: "CLEANS LIVER?" },
  ];
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, display: "flex", gap: 22 }}>
        {haplar.map((h) => {
          const [sc, al] = pop(t, h.bas, 0.5);
          return (
            <div key={h.metin} style={{ opacity: al, transform: `scale(${sc})` }}>
              <Hap metin={h.metin} renk={RENK.mercan} />
            </div>
          );
        })}
      </div>
    </>
  );
};

export default S06;
