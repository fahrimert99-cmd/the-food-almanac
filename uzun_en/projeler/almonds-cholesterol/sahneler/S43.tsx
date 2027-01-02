// Sahne 43 — bölüm kartı (PART 7): porsiyon, tür, yerine koyma.
import React from "react";
import { AdimAkisi, BolumKarti, RENK, SP, kelimeZamani } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/44", kirp: [960, 450, 1480, 840] },
  { gorsel: "tam/47", kirp: [120, 340, 920, 940] },
  { gorsel: "tam/48", kirp: [440, 200, 1480, 980] },
];

const S43: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <AdimAkisi t={t} x={500} y={820} boyut={28} adimlar={[
        { bas: K(1, "portion"), metin: "PORTION", renk: RENK.altin },
        { bas: K(1, "kind"), metin: "KIND", renk: RENK.yesil },
        { bas: K(1, "food it replaces"), metin: "SWAP", renk: RENK.koyuYesil },
      ]} />
    </>
  );
};

export default S43;
