// Sahne 50 — özet: öğünle çay/kahve bitkisel demiri azaltır; süt düzeltmez, bazı bitki çayları da azaltır.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S50: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const sut = K(1, "Milk");
  return (
    <>
      <Kamera gorsel="tam/50" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 20, 1840])}>
        <Etiket t={t} bas={K(0, "Tea")} capa={[590, 370]} konum={[250, 320]} metin="TEA" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "coffee")} capa={[1180, 370]} konum={[920, 270]} metin="COFFEE" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "meal")} bitis={sut - 0.2} capa={[730, 800]} konum={[330, 800]} metin="WITH A MEAL" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(1, "some herbal teas")} capa={[1500, 650]} konum={[1610, 880]} metin="SOME HERBAL TEAS" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "sharply reduce")} satirlar={["PLANT-TYPE IRON: SHARPLY LESS"]} x={960} y={100} boyut={76} hiza="orta"
        renkler={[RENK.koyuYesil]} />
      <Ikon t={t} bas={K(1, "not fix")} ad="carpi" x={150} y={770} zemin={RENK.mercan} />
      <BaslikBlok t={t} bas={sut} satirlar={["MILK"]} x={220} y={750} boyut={80} />
      <Not t={t} bas={K(1, "not fix")} metin="does not fix it" x={224} y={800} boyut={34} agirlik={800} />
    </>
  );
};

export default S50;
