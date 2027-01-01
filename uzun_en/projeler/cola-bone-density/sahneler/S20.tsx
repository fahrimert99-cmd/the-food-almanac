// Sahne 20 — bölüm kartı: diyet kola.
import React from "react";
import { BolumKarti, SP, Hap, RENK, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/21", kirp: [180, 160, 1180, 910] },
  { gorsel: "tam/22", kirp: [80, 100, 1200, 940] },
];

const S20: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, display: "flex", gap: 18 }}>
        {[{ metin: "DIET COLA", renk: RENK.altin, bas: K(0, "diet cola") }].map((o) => {
          const [sc, al] = pop(t, o.bas, 0.5);
          return (
            <div key={o.metin} style={{ transform: `scale(${sc})`, opacity: al }}>
              <Hap metin={o.metin} renk={o.renk} boyut={28} />
            </div>
          );
        })}
      </div>
    </>
  );
};

export default S20;
