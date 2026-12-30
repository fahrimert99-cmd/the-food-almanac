// Sahne 58 — kapanış kartı: abone ol çağrısı.
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/56", kirp: [110, 270, 930, 885] },
  { gorsel: "tam/57", kirp: [1160, 430, 1720, 850] },
  { gorsel: "tam/56", kirp: [1020, 260, 1800, 845] },
];

const S58: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "subscribe"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al }}>
        <Hap metin="SUBSCRIBE" renk={RENK.mercan} boyut={38} />
      </div>
    </>
  );
};

export default S58;
