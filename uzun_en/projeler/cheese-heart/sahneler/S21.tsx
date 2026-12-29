// Sahne 21 — bölüm kartı: gıda matrisi (PART 3).
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/22", kirp: [133, 293, 1067, 993] },
  { gorsel: "tam/23", kirp: [200, 267, 920, 807] },
  { gorsel: "tam/25", kirp: [400, 90, 1600, 990] },
];

const S21: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "whole structure"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al }}>
        <Hap metin="THE WHOLE STRUCTURE" renk={RENK.yesil} boyut={32} />
      </div>
    </>
  );
};

export default S21;
