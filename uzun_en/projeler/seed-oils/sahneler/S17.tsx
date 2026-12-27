// Sahne 17 — bölüm kartı: tereyağı, domuz yağı ya da sıvı yağ.
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/19", kirp: [180, 300, 1000, 915] },
  { gorsel: "tam/21", kirp: [90, 110, 1090, 960] },
];

const S17: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "what you would use"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 820, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al }}>
        <Hap metin="WHAT REPLACES IT?" renk={RENK.altin} boyut={32} />
      </div>
    </>
  );
};

export default S17;
