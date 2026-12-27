// Sahne 5 — bölüm kartı: sodyum çıkar, potasyum girer
import React from "react";
import { AdimAkisi, BolumKarti, RENK, SP, kelimeZamani } from "../kutuphane";

const S05: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={[
        { gorsel: "tam/07", kirp: [200, 450, 1000, 1050] },
        { gorsel: "tam/06", kirp: [200, 330, 960, 900] },
        { gorsel: "tam/08", kirp: [80, 310, 720, 790] },
      ]} />
      <AdimAkisi t={t} x={540} y={820} boyut={28} numarali={false} adimlar={[
        { bas: K(0, "sodium chloride"), metin: "SODIUM CHLORIDE", renk: RENK.mercan },
        { bas: K(1, "potassium chloride"), metin: "POTASSIUM CHLORIDE", renk: RENK.yesil },
      ]} />
    </>
  );
};

export default S05;
