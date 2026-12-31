// Sahne 42 — bölüm kartı: "Parboil, drain, simmer" (PART 6).
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/43", kirp: [80, 330, 1000, 1020] },
  { gorsel: "tam/44", kirp: [100, 250, 1100, 1000] },
  { gorsel: "tam/45", kirp: [80, 250, 1000, 940] },
];

const S42: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "Sheffield"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 780, opacity: al, transform: `scale(${sc})`, transformOrigin: "0% 50%" }}>
        <Hap metin="THE SHEFFIELD METHOD" renk={RENK.yesil} />
      </div>
    </>
  );
};

export default S42;
