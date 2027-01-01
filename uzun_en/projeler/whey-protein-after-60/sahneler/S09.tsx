// Sahne 9 — bölüm kartı: deneyler.
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/10", kirp: [60, 90, 1320, 1035] },
  { gorsel: "tam/12", kirp: [160, 150, 1240, 960] },
  { gorsel: "tam/13", kirp: [80, 80, 1400, 1070] },
];

const S09: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "careful experiments"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al }}>
        <Hap metin="CAREFUL EXPERIMENTS" renk={RENK.altin} boyut={30} />
      </div>
    </>
  );
};

export default S09;
