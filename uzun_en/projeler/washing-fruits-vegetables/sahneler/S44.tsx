// Sahne 44 — bölüm kartı: 60 yaş sonrası (PART 6).
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/45", kirp: [460, 120, 1540, 930] },
  { gorsel: "tam/47", kirp: [160, 320, 1040, 980] },
  { gorsel: "tam/48", kirp: [100, 170, 1100, 920] },
];

const S44: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "older adults"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%" }}>
        <Hap metin="EXTRA CARE: OLDER ADULTS" renk={RENK.mercan} boyut={30} />
      </div>
    </>
  );
};

export default S44;
