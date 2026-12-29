// Sahne 24 — bölüm kartı: "Reassuring, not proof".
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/25", kirp: [180, 380, 1110, 1078] },
  { gorsel: "tam/26", kirp: [1230, 340, 1790, 760] },
  { gorsel: "tam/28", kirp: [1020, 410, 1760, 965] },
];

const S24: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "limits"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al }}>
        <Hap metin="KNOW THE LIMITS" renk={RENK.mercan} boyut={32} />
      </div>
    </>
  );
};

export default S24;
