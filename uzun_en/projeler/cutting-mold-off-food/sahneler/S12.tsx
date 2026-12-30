// Sahne 12 — bölüm kartı: ekmek deneyi (PART 2).
import React from "react";
import { AdimAkisi, BolumKarti, RENK, SP, kelimeZamani } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/13", kirp: [760, 290, 1240, 650] },
  { gorsel: "tam/14", kirp: [190, 210, 910, 750] },
  { gorsel: "tam/16", kirp: [180, 220, 860, 730] },
];

const S12: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <AdimAkisi t={t} x={500} y={820} boyut={30} adimlar={[
        { bas: K(1, "grew mold"), metin: "GROW MOLD", renk: RENK.yesil },
        { bas: K(1, "went looking"), metin: "GO LOOKING", renk: RENK.altin },
      ]} />
    </>
  );
};

export default S12;
