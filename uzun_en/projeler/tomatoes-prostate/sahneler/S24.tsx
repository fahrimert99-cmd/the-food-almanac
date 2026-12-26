// Sahne 24 — bölüm kartı: "Cooked, with a little fat" (PART 3).
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/25", kirp: [150, 250, 1210, 1045] },
  { gorsel: "tam/29", kirp: [0, 0, 1440, 1080] },
  { gorsel: "tam/28", kirp: [330, 75, 1650, 1065] },
];

const S24: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "cooked tomatoes"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%" }}>
        <Hap metin="WHY COOKED TOMATOES?" renk={RENK.mercan} boyut={32} />
      </div>
    </>
  );
};

export default S24;
