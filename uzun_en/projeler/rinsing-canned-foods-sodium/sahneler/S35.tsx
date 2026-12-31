// Sahne 35 — bölüm kartı: sodyum ve kan basıncı (PART 5).
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/36", kirp: [110, 150, 1230, 990] },
  { gorsel: "tam/40", kirp: [480, 240, 1720, 1170] },
];

const S35: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "blood pressure"), 0.5);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 830, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%" }}>
        <Hap metin="YOUR BLOOD PRESSURE?" renk={RENK.mercan} />
      </div>
    </>
  );
};

export default S35;
