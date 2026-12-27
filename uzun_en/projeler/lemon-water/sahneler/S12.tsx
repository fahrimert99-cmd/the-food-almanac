// Sahne 12 — bölüm kartı: "The water does the work" (PART 2).
import React from "react";
import { BolumKarti, AdimAkisi, RENK, SP, kelimeZamani } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/13", kirp: [60, 110, 1140, 920] },
  { gorsel: "tam/15", kirp: [290, 140, 1310, 905] },
  { gorsel: "tam/17", kirp: [80, 90, 1160, 900] },
];

const S12: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <AdimAkisi t={t} x={540} y={830} boyut={28} numarali={false} adimlar={[
        { bas: K(1, "night without"), metin: "A NIGHT, NO DRINK", renk: RENK.altin },
        { bas: K(1, "glass of water"), metin: "A GLASS OF WATER", renk: RENK.yesil },
      ]} />
    </>
  );
};

export default S12;
