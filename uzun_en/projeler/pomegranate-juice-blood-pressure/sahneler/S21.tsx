// Sahne 21 — bölüm kartı: "How it might work" (PART 3).
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/22", kirp: [100, 150, 940, 780] },
  { gorsel: "tam/24", kirp: [420, 190, 1220, 790] },
  { gorsel: "tam/25", kirp: [395, 120, 1195, 720] },
];

const S21: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "none is settled"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, opacity: al, transform: `scale(${sc})`, transformOrigin: "0% 50%" }}>
        <Hap metin="NONE IS SETTLED YET" renk={RENK.altin} />
      </div>
    </>
  );
};

export default S21;
