// Sahne 31 — bölüm kartı: "What the FDA decided" (PART 4).
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp?: [number, number, number, number] }[] = [
  { gorsel: "tam/32", kirp: [100, 360, 1060, 1080] },
  { gorsel: "tam/33", kirp: [60, 200, 1060, 950] },
  { gorsel: "tam/35", kirp: [80, 190, 1200, 1030] },
];

const S31: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const oge = [{ bas: K(0, "verdict"), metin: "THE VERDICT" }, { bas: K(0, "pills"), metin: "THE PILLS" }];
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, display: "flex", gap: 24 }}>
        {oge.map((o) => {
          const [sc, al] = pop(t, o.bas, 0.5);
          return <div key={o.metin} style={{ transform: `scale(${sc})`, opacity: al }}><Hap metin={o.metin} renk={RENK.altin} boyut={32} /></div>;
        })}
      </div>
    </>
  );
};

export default S31;
