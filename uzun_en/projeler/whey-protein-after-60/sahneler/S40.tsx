// Sahne 40 — bölüm kartı: böbrekler ve ilaçlar (PART 5).
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/42", kirp: [120, 130, 1210, 948] },
  { gorsel: "tam/43", kirp: [600, 110, 1660, 905] },
  { gorsel: "tam/46", kirp: [40, 140, 1040, 890] },
];

const S40: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "bad for your kidneys"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al }}>
        <Hap metin="WHEY AND KIDNEYS?" renk={RENK.mercan} boyut={30} />
      </div>
    </>
  );
};

export default S40;
