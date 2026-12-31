// Sahne 51 — özet: su basmış tarla, kökler, esmer / beyaz pirinç.
import React from "react";
import { BaslikBlok, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S51: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tEsmer = K(1, "Brown rice");
  return (
    <>
      <Kamera gorsel="tam/51" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 50, 1800])}>
        <Etiket t={t} bas={K(0, "flooded fields")} bitis={tEsmer - 0.2} capa={[1500, 850]} konum={[1520, 560]} metin="FLOODED FIELDS" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(0, "roots")} bitis={tEsmer - 0.2} capa={[355, 815]} konum={[420, 560]} metin="ROOTS" renk={RENK.yesil} />
        <Etiket t={t} bas={tEsmer} capa={[905, 715]} konum={[500, 610]} metin="BROWN RICE" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "white")} capa={[1180, 745]} konum={[1500, 610]} metin="WHITE RICE" renk={RENK.lacivert} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "more arsenic")} bitis={tEsmer - 0.2} satirlar={["MORE ARSENIC"]} x={960} y={120} boyut={96} hiza="orta" renkler={[RENK.koyuYesil]} />
      <BaslikBlok t={t} bas={K(1, "holds more")} satirlar={["BROWN HOLDS MORE"]} x={960} y={120} boyut={96} hiza="orta" renkler={[RENK.koyuYesil]} />
    </>
  );
};

export default S51;
