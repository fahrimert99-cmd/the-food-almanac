// Sahne 50 — bir su bardağı: denemelerde taze meyve değil toz kullanıldı.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S50: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/50" pencere={kameraYolu(t, s.sure, [20, 12, 1880], [60, 34, 1780])}>
        <Etiket t={t} bas={K(1, "powder")} capa={[840, 650]} konum={[1110, 430]} metin="POWDER" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "Fresh fruit")} capa={[540, 330]} konum={[205, 180]} metin="FRESH FRUIT" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "about")} satirlar={["ABOUT", "A CUP"]} x={1860} y={250} boyut={104} hiza="sag" />
      <Not t={t} bas={K(1, "Two of the trials")} metin="Two of the trials" x={1860} y={450} hiza="sag" boyut={34} />
      <VurguRozet t={t} bas={K(1, "one to one")} vurgu="1–1¼ CUPS" not="a day, as powder equivalent" x={1580} y={510}
        genislik={480} boyut={90} />
      <Not t={t} bas={K(2, "not what")} metin="Powder was tested, not fresh berries" x={1860} y={760} hiza="sag" boyut={34}
        genislik={460} agirlik={800} renk={RENK.mercan} />
    </>
  );
};

export default S50;
