// Sahne 31 — bölüm kartı: kırık kalça
import React from "react";
import { AdimAkisi, BolumKarti, RENK, SP, kelimeZamani } from "../kutuphane";

const S31: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={[
        { gorsel: "tam/32", kirp: [180, 200, 1180, 950] },
        { gorsel: "tam/33", kirp: [90, 150, 990, 825] },
        { gorsel: "tam/36", kirp: [420, 150, 900, 510] },
      ]} />
      <AdimAkisi t={t} x={475} y={780} boyut={30} numarali={false} adimlar={[
        { bas: K(0, "Bone density"), metin: "BONE DENSITY", renk: RENK.altin },
        { bas: K(0, "broken bones"), metin: "BROKEN BONES", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S31;
