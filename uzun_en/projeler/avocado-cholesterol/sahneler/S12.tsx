// Sahne 12 — bölüm kartı: altı aylık deneme.
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/13", kirp: [100, 240, 1000, 915] },
  { gorsel: "tam/14", kirp: [100, 140, 1120, 905] },
  { gorsel: "tam/15", kirp: [80, 270, 1080, 1020] },
];

const S12: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, a] = pop(t, K(0, "largest test"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, opacity: a, transform: `scale(${sc})`, transformOrigin: "0 50%" }}>
        <Hap metin="LARGEST TEST SO FAR" renk={RENK.altin} boyut={30} />
      </div>
    </>
  );
};

export default S12;
