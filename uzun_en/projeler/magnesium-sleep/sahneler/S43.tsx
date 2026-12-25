// Sahne 43 — bölüm kartı: üst sınır (PART 7).
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/44", kirp: [100, 190, 1100, 940] },
  { gorsel: "tam/45", kirp: [360, 90, 1500, 945] },
  { gorsel: "tam/47", kirp: [100, 150, 1140, 930] },
];

const S43: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "supplement"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%" }}>
        <Hap metin="THINKING ABOUT A SUPPLEMENT?" renk={RENK.mercan} boyut={30} />
      </div>
    </>
  );
};

export default S43;
