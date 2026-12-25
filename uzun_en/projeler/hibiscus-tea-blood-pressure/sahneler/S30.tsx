// Sahne 30 — bölüm kartı: en temkinli derleme.
import React from "react";
import { AdimAkisi, BolumKarti, RENK, SP, kelimeZamani } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/31", kirp: [150, 220, 1110, 940] },
  { gorsel: "tam/32", kirp: [560, 230, 1360, 830] },
];

const S30: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <AdimAkisi t={t} x={420} y={870} boyut={30} numarali={false} adimlar={[
        { bas: K(0, "cautious"), metin: "MOST CAUTIOUS VOICE", renk: RENK.altin },
      ]} />
    </>
  );
};

export default S30;
