// Sahne 42 — bölüm kartı: tavuk, balık ve et (PART 6).
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/43", kirp: [150, 240, 1090, 945] },
  { gorsel: "tam/48", kirp: [360, 210, 1200, 840] },
  { gorsel: "tam/45", kirp: [300, 390, 1100, 990] },
];

const S42: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 780, display: "flex", gap: 20 }}>
        {[["chicken", "CHICKEN"], ["fish", "FISH"]].map(([ifade, metin]) => {
          const [sc, al] = pop(t, K(1, ifade), 0.5);
          return (
            <div key={metin} style={{ transform: `scale(${sc})`, opacity: al }}>
              <Hap metin={metin} renk={RENK.altin} boyut={34} />
            </div>
          );
        })}
      </div>
    </>
  );
};

export default S42;
