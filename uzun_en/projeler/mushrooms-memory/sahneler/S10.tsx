// Sahne 10 — bölüm kartı: Singapur çalışması (PART 1).
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/11", kirp: [130, 370, 810, 880] },
  { gorsel: "tam/13", kirp: [640, 170, 1520, 830] },
  { gorsel: "tam/12", kirp: [140, 300, 940, 900] },
];

const S10: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "from the opening"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%" }}>
        <Hap metin="FROM THE OPENING" renk={RENK.altin} boyut={28} />
      </div>
    </>
  );
};

export default S10;
