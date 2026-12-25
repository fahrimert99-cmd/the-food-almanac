// Sahne 11 — bölüm kartı: büyük ABD çalışmaları (PART 2).
import React from "react";
import { AdimAkisi, BolumKarti, RENK, SP, kelimeZamani } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/12", kirp: [240, 150, 1200, 870] },
  { gorsel: "tam/13", kirp: [760, 100, 1660, 775] },
  { gorsel: "tam/15", kirp: [480, 200, 1440, 920] },
];

const S11: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <AdimAkisi t={t} x={545} y={810} boyut={26} numarali={false} adimlar={[
        { bas: K(0, "what people"), metin: "WHAT THEY ATE", renk: RENK.yesil },
        { bas: K(0, "who went"), metin: "WHO DEVELOPED DIABETES", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S11;
