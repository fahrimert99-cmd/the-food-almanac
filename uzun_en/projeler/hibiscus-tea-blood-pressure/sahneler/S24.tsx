// Sahne 24 — bölüm kartı: birleştirilmiş çalışmalar.
import React from "react";
import { AdimAkisi, BolumKarti, RENK, SP, kelimeZamani } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/25", kirp: [130, 200, 1130, 950] },
  { gorsel: "tam/26", kirp: [80, 300, 940, 945] },
  { gorsel: "tam/27", kirp: [300, 100, 900, 550] },
];

const S24: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <AdimAkisi t={t} x={500} y={885} boyut={30} numarali={false} adimlar={[
        { bas: K(0, "One trial"), metin: "ONE TRIAL", renk: RENK.mercan },
        { bas: K(1, "pool"), metin: "MANY, POOLED", renk: RENK.yesil },
      ]} />
    </>
  );
};

export default S24;
