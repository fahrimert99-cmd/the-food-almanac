// Sahne 37: yoğurt, ekşi krema, reçel: üstünden kazımak yetmez
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S37: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/37" pencere={kameraYolu(t, s.sure, [0, 20, 1900], [20, 50, 1780])}>
        <Etiket t={t} bas={K(0, "Yogurt")} capa={[830, 780]} konum={[1060, 885]} metin="YOGURT · SOUR CREAM" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "jam")} capa={[500, 620]} konum={[180, 890]} metin="JAM OR JELLY" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "off the top")} capa={[640, 250]} konum={[940, 130]} metin="MOLD ON TOP" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(1, "scooping")} satirlar={s.meta.baslik!.satirlar} x={1440} y={350} boyut={130} hiza="orta"
        renkler={[RENK.lacivert, RENK.mercan]} />
      <Not t={t} bas={K(1, "common habit")} bitis={K(2, "mold") - 0.2} metin="A very common habit" x={1440} y={640} boyut={44} hiza="orta" genislik={700} />
      <Ikon t={t} bas={K(2, "toxin")} ad="uyari" x={1440} y={670} boyut={110} zemin={RENK.mercan} />
      <Not t={t} bas={K(2, "mold")} metin="The mold could be producing a toxin" x={1440} y={750} boyut={40} agirlik={800} hiza="orta" genislik={800} />
    </>
  );
};

export default S37;
