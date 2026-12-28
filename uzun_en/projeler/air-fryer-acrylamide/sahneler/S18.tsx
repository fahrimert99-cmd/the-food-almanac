// Sahne 18 — bölüm kartı: akrilamid nedir.
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/19", kirp: [390, 120, 990, 570] },
  { gorsel: "tam/19", kirp: [930, 130, 1690, 700] },
  { gorsel: "tam/21", kirp: [290, 660, 770, 1020] },
];

const S18: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(2, "ingredient list"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al }}>
        <Hap metin="NOT ON ANY INGREDIENT LIST" renk={RENK.mercan} boyut={30} />
      </div>
    </>
  );
};

export default S18;
