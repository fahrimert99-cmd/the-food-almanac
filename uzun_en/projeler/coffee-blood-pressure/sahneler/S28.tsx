// Sahne 28 — bölüm kartı: uzun vadeli bakış (PART 4).
import React from "react";
import { AdimAkisi, BolumKarti, RENK, SP, kelimeZamani } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/29", kirp: [100, 150, 1100, 900] },
  { gorsel: "tam/31", kirp: [420, 130, 1460, 910] },
  { gorsel: "tam/32", kirp: [200, 150, 1000, 750] },
];

const S28: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <AdimAkisi t={t} x={445} y={800} boyut={30} numarali={false} adimlar={[
        { bas: K(0, "short bump"), metin: "SHORT BUMP", renk: RENK.altin },
        { bas: K(1, "many years"), metin: "MANY YEARS", renk: RENK.koyuYesil },
      ]} />
    </>
  );
};

export default S28;
