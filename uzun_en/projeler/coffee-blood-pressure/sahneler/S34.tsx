// Sahne 34 — bölüm kartı: çok yüksek tansiyon (PART 5).
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/35", kirp: [260, 40, 1660, 1080] },
  { gorsel: "tam/36", kirp: [40, 180, 1000, 900] },
  { gorsel: "tam/40", kirp: [480, 60, 1840, 1080] },
];

const S34: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "very high"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%" }}>
        <Hap metin="WHAT DOES COFFEE MEAN HERE?" renk={RENK.mercan} boyut={28} />
      </div>
    </>
  );
};

export default S34;
