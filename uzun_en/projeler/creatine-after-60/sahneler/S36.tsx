// Sahne 36 — bölüm kartı: böbrekler (PART 4).
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/39", kirp: [115, 200, 1045, 898] },
  { gorsel: "tam/37", kirp: [40, 100, 940, 775] },
  { gorsel: "tam/38", kirp: [300, 60, 1620, 1050] },
];

const S36: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "important twist"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 800, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al }}>
        <Hap metin="AN IMPORTANT TWIST" renk={RENK.altin} boyut={30} />
      </div>
    </>
  );
};

export default S36;
