// Sahne 35 — BÖLÜM 4 kartı.
import React from "react";
import { BolumKarti, SP, RENK, Not, kelimeZamani } from "../kutuphane";

const S35: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <BolumKarti t={t} s={s} gorseller={[
        { gorsel: "tam/36", kirp: [420, 150, 1400, 885] },
        { gorsel: "tam/37", kirp: [500, 290, 1260, 860] },
        { gorsel: "tam/38", kirp: [260, 160, 1140, 820] },
      ]} />
      <Not t={t} bas={K(1, "surprisingly quickly")} metin="Body levels can change quickly" x={142} y={790} boyut={34} renk={RENK.koyuYesil} agirlik={800} />
    </>
  );
};

export default S35;
