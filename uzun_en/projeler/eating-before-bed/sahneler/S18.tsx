// Sahne 18 — bölüm kartı: melatonin ve insülin (PART 3).
import React from "react";
import { AdimAkisi, BolumKarti, RENK, SP, kelimeZamani } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/19", kirp: [130, 60, 850, 600] },
  { gorsel: "tam/20", kirp: [320, 260, 1040, 800] },
  { gorsel: "tam/22", kirp: [110, 40, 850, 595] },
];

const S18: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <AdimAkisi t={t} x={440} y={830} boyut={30} numarali={false} adimlar={[
        { bas: K(0, "same food"), metin: "SAME FOOD", renk: RENK.koyuYesil },
        { bas: K(0, "few hours later"), metin: "HOURS LATER", renk: RENK.altin },
      ]} />
    </>
  );
};

export default S18;
