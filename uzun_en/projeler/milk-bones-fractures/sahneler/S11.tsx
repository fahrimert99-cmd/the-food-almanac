// Sahne 11 — bölüm kartı (PART 2): büyük çalışmalar.
import React from "react";
import { AdimAkisi, BolumKarti, RENK, SP, kelimeZamani } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/12", kirp: [240, 420, 1040, 1020] },
  { gorsel: "tam/15", kirp: [100, 260, 1000, 935] },
  { gorsel: "tam/16", kirp: [100, 160, 1060, 880] },
];

const S11: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <AdimAkisi t={t} numarali={false} x={575} y={800} boyut={25} adimlar={[
        { bas: K(0, "what they eat"), metin: "WHAT THEY EAT", renk: RENK.yesil },
        { bas: K(0, "waited"), metin: "WAIT", renk: RENK.altin },
        { bas: K(0, "who breaks"), metin: "WHO BREAKS A BONE", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S11;
