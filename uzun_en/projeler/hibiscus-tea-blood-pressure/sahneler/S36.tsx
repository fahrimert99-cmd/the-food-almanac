// Sahne 36 — bölüm kartı: etkinin olası yolları (PART 6).
import React from "react";
import { AdimAkisi, BolumKarti, RENK, SP, kelimeZamani } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/37", kirp: [340, 120, 1660, 1080] },
  { gorsel: "tam/38", kirp: [180, 270, 1180, 1020] },
  { gorsel: "tam/39", kirp: [240, 0, 1680, 1080] },
];

const S36: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <AdimAkisi t={t} x={420} y={800} boyut={28} numarali={false} adimlar={[
        { bas: K(1, "animal"), metin: "ANIMALS", renk: RENK.altin },
        { bas: K(1, "test tube"), metin: "TEST TUBES", renk: RENK.koyuYesil },
      ]} />
    </>
  );
};

export default S36;
