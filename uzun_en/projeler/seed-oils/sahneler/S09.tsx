// Sahne 9 — bölüm kartı: omega-6 ve iltihap (PART 1).
import React from "react";
import { AdimAkisi, BolumKarti, RENK, SP, kelimeZamani } from "../kutuphane";

const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/10", kirp: [60, 200, 1060, 950] },
  { gorsel: "tam/12", kirp: [0, 60, 1220, 975] },
  { gorsel: "tam/14", kirp: [0, 60, 1200, 960] },
];

const S09: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <AdimAkisi t={t} x={555} y={830} boyut={28} numarali={false} adimlar={[
        { bas: K(1, "defense response"), metin: "DEFENSE RESPONSE", renk: RENK.altin },
        { bas: K(1, "smolders quietly"), metin: "QUIET FOR YEARS", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S09;
