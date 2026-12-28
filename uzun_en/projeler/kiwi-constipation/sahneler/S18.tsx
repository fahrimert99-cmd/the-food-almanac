// Sahne 18 — bölüm kartı: kivi ve psyllium; altta üç ülke sırayla gelir.
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/19", kirp: [440, 620, 960, 1010] },
  { gorsel: "tam/20", kirp: [180, 150, 1140, 870] },
  { gorsel: "tam/17", kirp: [520, 250, 1320, 850] },
];
const ULKELER = [["New Zealand", "NEW ZEALAND"], ["Italy", "ITALY"], ["Japan", "JAPAN"]];

const S18: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, display: "flex", gap: 18 }}>
        {ULKELER.map(([ifade, metin]) => {
          const [sc, al] = pop(t, K(0, ifade), 0.5);
          return (
            <div key={metin} style={{ transform: `scale(${sc})`, opacity: al }}>
              <Hap metin={metin} renk={RENK.altin} />
            </div>
          );
        })}
      </div>
    </>
  );
};

export default S18;
