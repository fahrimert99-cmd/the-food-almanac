// Sahne 64 — kapanış kartı.
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/59", kirp: [1220, 110, 1700, 470] },
  { gorsel: "tam/57", kirp: [870, 610, 1230, 880] },
  { gorsel: "tam/61", kirp: [260, 240, 1140, 900] },
];

const S64: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "subscribe"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al }}>
        <Hap metin="SUBSCRIBE FOR MORE" renk={RENK.mercan} boyut={36} />
      </div>
    </>
  );
};

export default S64;
