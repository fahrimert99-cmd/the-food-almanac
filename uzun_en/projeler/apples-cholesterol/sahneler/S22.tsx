// Sahne 22 — bölüm kartı: bütün meyve mi, meyve suyu mu (PART 3).
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/23", kirp: [0, 240, 880, 900] },
  { gorsel: "tam/25", kirp: [20, 100, 1140, 940] },
  { gorsel: "tam/26", kirp: [520, 120, 1400, 780] },
];

const S22: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "Danish study"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, display: "flex", transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al }}>
        <Hap metin="A DANISH STUDY" renk={RENK.altin} />
      </div>
    </>
  );
};

export default S22;
