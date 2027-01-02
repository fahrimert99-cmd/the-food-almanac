// Sahne 4 — kanal tanıtımı ve soru: mantar nedir?
import React from "react";
import { BaslikBlok, Kamera, MARKA, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S04: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/04" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 22, 1840])} />
      <BaslikBlok t={t} bas={K(0, "The Food")} satirlar={MARKA.filigran.split(" ")} x={55} y={170} boyut={80}
        renkler={[RENK.lacivert, RENK.lacivert, RENK.koyuYesil]} />
      <BaslikBlok t={t} bas={K(1, "what a mushroom")} satirlar={["WHAT IS A", "MUSHROOM?"]} x={1875} y={170} boyut={68} hiza="sag" />
    </>
  );
};

export default S04;
