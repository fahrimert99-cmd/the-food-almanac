// Sahne 5 — bölüm kartı: iki demir türü.
import React from "react";
import { AdimAkisi, BolumKarti, RENK, SP, kelimeZamani } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/06", kirp: [100, 250, 1140, 1030] },
  { gorsel: "tam/07", kirp: [100, 300, 980, 960] },
  { gorsel: "tam/08", kirp: [100, 120, 1100, 870] },
];

const S05: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <AdimAkisi t={t} x={480} y={830} boyut={30} numarali={false} adimlar={[
        { bas: K(0, "oxygen"), metin: "OXYGEN", renk: RENK.mercan },
        { bas: K(0, "lungs"), metin: "LUNGS", renk: RENK.altin },
        { bas: K(0, "every other part"), metin: "WHOLE BODY", renk: RENK.yesil },
      ]} />
    </>
  );
};

export default S05;
