// Sahne 14 — bölüm kartı: sebzeler. Kırpımlar 17'deki bozuk kadranı dışarıda tutar.
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/18", kirp: [240, 160, 1000, 730] },
  { gorsel: "tam/17", kirp: [660, 190, 1180, 580] },
  { gorsel: "tam/15", kirp: [680, 470, 1280, 920] },
];

const S14: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "more modest"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al }}>
        <Hap metin="MORE MODEST RESULTS" renk={RENK.altin} boyut={32} />
      </div>
    </>
  );
};

export default S14;
