// Sahne 26 — bölüm kartı: "The limits" (PART 4).
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/27", kirp: [100, 90, 1220, 930] },
  { gorsel: "tam/28", kirp: [60, 70, 1200, 925] },
  { gorsel: "tam/30", kirp: [80, 120, 1280, 1020] },
];

const S26: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "less tidy"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%" }}>
        <Hap metin="LESS TIDY THAN ADS" renk={RENK.mercan} />
      </div>
    </>
  );
};

export default S26;
