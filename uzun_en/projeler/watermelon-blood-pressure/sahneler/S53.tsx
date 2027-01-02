// Sahne 53 — bölüm kartı: "Recap".
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/54", kirp: [130, 180, 1130, 930] },
  { gorsel: "tam/55", kirp: [100, 110, 1180, 920] },
  { gorsel: "tam/56", kirp: [300, 340, 1000, 865] },
];

const S53: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "recap"), 0.45);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 810, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al }}>
        <Hap metin="LET'S RECAP" renk={RENK.altin} boyut={30} />
      </div>
    </>
  );
};

export default S53;
