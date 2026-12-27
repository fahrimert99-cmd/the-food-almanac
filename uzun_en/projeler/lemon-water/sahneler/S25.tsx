// Sahne 25 — bölüm kartı: böbrek taşları (PART 4).
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/26", kirp: [180, 180, 1180, 930] },
  { gorsel: "tam/29", kirp: [1190, 370, 1750, 790] },
  { gorsel: "tam/28", kirp: [160, 260, 1480, 1060] },
];

const S25: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, display: "flex", gap: 22 }}>
        {[["water", "WATER", RENK.lacivert], ["citrate", "CITRATE", RENK.altin]].map(([f, m, r]) => {
          const [sc, al] = pop(t, K(1, f), 0.5);
          return <div key={m} style={{ transform: `scale(${sc})`, opacity: al }}><Hap metin={m} renk={r} boyut={34} /></div>;
        })}
      </div>
    </>
  );
};

export default S25;
