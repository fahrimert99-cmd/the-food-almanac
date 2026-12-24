// Sahne 46 — bölüm kartı: Who needs caution (PART 7).
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/47", kirp: [280, 150, 1080, 750] },
  { gorsel: "tam/48", kirp: [500, 360, 1460, 1080] },
  { gorsel: "tam/49", kirp: [1000, 130, 1720, 670] },
];

const S46: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const ogeler = [
    { bas: K(0, "reasonable food"), m: "MOST: REASONABLE", r: RENK.yesil },
    { bas: K(1, "real caution"), m: "SOME: CAUTION", r: RENK.mercan },
  ];
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, display: "flex", gap: 22 }}>
        {ogeler.map((o) => {
          const [sc, al] = pop(t, o.bas, 0.5);
          return (
            <div key={o.m} style={{ opacity: al, transform: `scale(${sc})` }}>
              <Hap metin={o.m} renk={o.r} boyut={30} />
            </div>
          );
        })}
      </div>
    </>
  );
};

export default S46;
