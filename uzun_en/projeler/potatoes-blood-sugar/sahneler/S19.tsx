// Sahne 19 — bölüm kartı: "Compared with what?" (PART 3).
import React from "react";
import { AdimAkisi, BolumKarti, RENK, SP, kelimeZamani } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/20", kirp: [100, 250, 1140, 1030] },
  { gorsel: "tam/22", kirp: [150, 230, 1150, 980] },
  { gorsel: "tam/21", kirp: [130, 200, 1330, 1100] },
];

const S19: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <AdimAkisi t={t} x={470} y={800} boyut={30} numarali={false} adimlar={[
        { bas: K(1, "depends"), metin: "THIS FOOD", renk: RENK.altin },
        { bas: K(1, "replaces"), metin: "VS. WHAT IT REPLACES", renk: RENK.koyuYesil },
      ]} />
    </>
  );
};

export default S19;
