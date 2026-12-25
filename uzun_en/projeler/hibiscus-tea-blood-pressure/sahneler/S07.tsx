// Sahne 7 — kırmızı renk: antosiyaninler ve meyvelerle akrabalık.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S07: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b1 = K(1, "Researchers") - 0.1;
  return (
    <>
      <Kamera gorsel="tam/07" pencere={kameraYolu(t, s.sure, [20, 10, 1880], [80, 40, 1760])}>
        <Etiket t={t} bas={K(0, "red color")} capa={[830, 470]} konum={[410, 340]} metin="RED COLOR" renk={RENK.mercan} boyut={34} bitis={b1} />
        <Etiket t={t} bas={K(0, "berries")} capa={[1385, 780]} konum={[1660, 700]} metin="BERRIES" renk={RENK.altin} boyut={34} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "anthocyanins")} satirlar={["ANTHO-", "CYANINS"]} x={1650} y={260} boyut={112} hiza="orta"
        renkler={[RENK.koyuYesil, RENK.koyuYesil]} />
      <Not t={t} bas={K(0, "related")} metin="related to berry pigments" x={1650} y={460} boyut={32} hiza="orta" genislik={480} agirlik={800} />
      <Ikon t={t} bas={K(1, "suspect")} ad="soru" x={340} y={220} boyut={110} zemin={RENK.altin} />
      <BaslikBlok t={t} bas={K(1, "play a part")} satirlar={["PLAY A PART?"]} x={340} y={370} boyut={88} hiza="orta" />
      <Not t={t} bas={K(1, "suspect") + 0.2} metin="researchers suspect" x={340} y={450} boyut={34} hiza="orta" genislik={500} agirlik={800} />
    </>
  );
};

export default S07;
