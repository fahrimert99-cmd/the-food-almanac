// Sahne 49 — bölüm kartı: yaban mersinini kullanmak.
import React from "react";
import { BolumKarti, Hap, RENK, SP, kelimeZamani, pop } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/50", kirp: [280, 120, 1240, 840] },
  { gorsel: "tam/54", kirp: [720, 240, 1720, 990] },
  { gorsel: "tam/56", kirp: [70, 220, 1150, 1030] },
];

const S49: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "sensibly"), 0.45);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <div style={{ position: "absolute", left: 140, top: 790, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al }}>
        <Hap metin="SENSIBLY" renk={RENK.yesil} boyut={32} />
      </div>
    </>
  );
};

export default S49;
