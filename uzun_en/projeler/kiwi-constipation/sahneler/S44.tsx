// Sahne 44 — bölüm kartı: dört haftalık kivi denemesi.
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/45", kirp: [120, 190, 1120, 940] },
  { gorsel: "tam/46", kirp: [300, 80, 1580, 1040] },
  { gorsel: "tam/47", kirp: [0, 180, 960, 900] },
];

const S44: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, display: "flex", gap: 20 }}>
        {[["SIMPLE", "simple", RENK.yesil], ["CAREFUL", "careful", RENK.altin]].map(([m, ifade, renk]) => {
          const [sc, al] = pop(t, K(0, ifade), 0.45);
          return <div key={m} style={{ transform: `scale(${sc})`, opacity: al }}><Hap metin={m} renk={renk} /></div>;
        })}
      </div>
    </>
  );
};

export default S44;
