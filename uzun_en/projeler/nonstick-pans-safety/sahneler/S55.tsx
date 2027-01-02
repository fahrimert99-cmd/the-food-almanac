// Sahne 55 — kapanış kartı.
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/50", kirp: [960, 120, 1860, 795] },
  { gorsel: "tam/52", kirp: [960, 180, 1860, 855] },
  { gorsel: "tam/54", kirp: [400, 430, 1320, 1120] },
];

const S55: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "subscribe"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al }}>
        <Hap metin="SUBSCRIBE" renk={RENK.mercan} boyut={36} />
      </div>
    </>
  );
};

export default S55;
