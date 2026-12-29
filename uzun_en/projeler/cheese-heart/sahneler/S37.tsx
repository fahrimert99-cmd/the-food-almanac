// Sahne 37 — bölüm kartı: 60 yaş sonrası kas ve kemik (PART 5).
import React from "react";
import { AdimAkisi, BolumKarti, RENK, SP, kelimeZamani } from "../kutuphane";

// Kart görselleri: bölümün sahnelerinden 4:3 kırpımlar
const GORSELLER: { gorsel: string; kirp: [number, number, number, number] }[] = [
  { gorsel: "tam/38", kirp: [100, 110, 1060, 830] },
  { gorsel: "tam/39", kirp: [660, 190, 1260, 640] },
  { gorsel: "tam/41", kirp: [360, 100, 1640, 1060] },
];

const S37: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={GORSELLER} />
      <AdimAkisi t={t} x={500} y={815} boyut={28} numarali={false} adimlar={[
        { bas: K(2, "nutrition"), metin: "NUTRIENT-DENSE", renk: RENK.yesil },
        { bas: K(2, "small serving"), metin: "SMALL SERVING", renk: RENK.altin },
      ]} />
    </>
  );
};

export default S37;
