// Sahne 10 — bölüm kartı: "Tagged iron, test meals" (PART 2).
import React from "react";
import { AdimAkisi, BolumKarti, RENK, SP, kelimeZamani } from "../kutuphane";

// Bölümün sahnelerinden 4:3 kırpımlar (yemek, hamburger ve fincanlar, iki fincan)
const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/11", kirp: [400, 210, 1520, 1050] },
  { gorsel: "tam/13", kirp: [500, 180, 1660, 1050] },
  { gorsel: "tam/14", kirp: [120, 90, 1240, 930] },
];

const S10: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <AdimAkisi t={t} x={540} y={830} boyut={28} adimlar={[
        { bas: K(1, "tag"), metin: "TAG", renk: RENK.altin },
        { bas: K(1, "measure"), metin: "MEASURE", renk: RENK.koyuYesil },
        { bas: K(2, "compare"), metin: "COMPARE", renk: RENK.yesil },
      ]} />
    </>
  );
};

export default S10;
