import React from "react";
import { AdimAkisi, BolumKarti, RENK, SP, kelimeZamani } from "../kutuphane";

// Bölüm kartı: şeker ve düzen
const S27: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={[
        { gorsel: "tam/28", kirp: [140, 210, 1220, 1020] },
        { gorsel: "tam/30", kirp: [430, 260, 1530, 1080] },
        { gorsel: "tam/32", kirp: [440, 250, 1560, 1080] },
      ]} />
      <AdimAkisi t={t} x={560} y={815} boyut={28} numarali={false} adimlar={[
        { bas: K(0, "thick gel"), metin: "THICK GEL", renk: RENK.altin },
        { bas: K(0, "may slow"), metin: "MAY SLOW SUGAR UPTAKE", renk: RENK.yesil },
      ]} />
    </>
  );
};

export default S27;
