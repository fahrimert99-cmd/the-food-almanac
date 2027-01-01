// Sahne 14 — bölüm kartı: "What lab tests show" (PART 2).
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/15", kirp: [240, 240, 1040, 840] },
  { gorsel: "tam/18", kirp: [160, 90, 1080, 780] },
  { gorsel: "tam/16", kirp: [120, 470, 860, 1025] },
];

const S14: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const ogeler = [
    { bas: K(0, "decades"), metin: "DECADES ON THE COUNTER", renk: RENK.altin },
    { bas: K(1, "actually find"), metin: "WHAT DO TESTS FIND?", renk: RENK.koyuYesil },
  ];
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      {ogeler.map((o, i) => {
        const [sc, al] = pop(t, o.bas, 0.5);
        const cik = i === 0 ? pop(t, ogeler[1].bas - 0.2, 0.2)[1] : 0;
        if (al <= 0) return null;
        return (
          <div key={o.metin} style={{ position: "absolute", left: 140, top: 790, opacity: al * (1 - cik), transform: `scale(${sc})`, transformOrigin: "0 50%" }}>
            <Hap metin={o.metin} renk={o.renk} boyut={30} />
          </div>
        );
      })}
    </>
  );
};

export default S14;
