// Sahne 51 — ürik asit sayını öğren: tüp + defter, sağda başlık ve adımlar.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S51: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  return (
    <>
      <Kamera gorsel="tam/51" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1800])}>
        <Etiket t={t} bas={K(0, "uric acid")} capa={[510, 500]} konum={[810, 330]} metin="URIC ACID" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "Write it down")} capa={[260, 760]} konum={[240, 520]} metin="NOTEBOOK" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "number")} satirlar={s.meta.baslik!.satirlar} x={1440} y={210} boyut={116} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "at your target")} bitis={c[2].bas - 0.2} vurgu="ON TARGET?" not="tells you far more than any juice" x={1440} y={500}
        genislik={620} boyut={92} />
      <Liste t={t} x={1130} y={500} aralik={118} boyut={40} isaret="onay" genislik={720} ogeler={[
        { bas: K(2, "Write it down"), metin: "WRITE IT DOWN" },
        { bas: K(2, "next visit"), metin: "BRING IT TO YOUR VISIT" },
        { bas: K(2, "note of any flares"), metin: "NOTE ANY FLARES" },
      ]} />
    </>
  );
};

export default S51;
