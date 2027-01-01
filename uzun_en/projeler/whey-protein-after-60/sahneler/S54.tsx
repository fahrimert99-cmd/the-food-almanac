// Sahne 54 — özet: antrenmanla küçük katkı, tek başına güvenilir kas artışı yok.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S54: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tTek = K(1, "healthy older adults");
  return (
    <>
      <Kamera gorsel="tam/54" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1840])}>
        <Etiket t={t} bas={K(0, "strength training")} capa={[330, 780]} konum={[180, 600]} metin="TRAINING" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "whey")} capa={[700, 420]} konum={[980, 330]} metin="WHEY" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={0.25} satirlar={s.meta.baslik!.satirlar} x={1260} y={220} boyut={112} />
      <Ikon t={t} bas={K(0, "modest")} ad="onay" x={1310} y={525} />
      <Not t={t} bas={K(0, "modest")} metin="MODEST BOOST" x={1380} y={500} boyut={44} agirlik={800} />
      <Not t={t} bas={K(0, "leg strength")} metin="Mostly leg strength" x={1380} y={562} boyut={34} />
      <Ikon t={t} bas={K(1, "only drink")} ad="carpi" x={1310} y={735} zemin={RENK.mercan} />
      <Not t={t} bas={tTek} metin="SHAKE ALONE" x={1380} y={688} boyut={44} agirlik={800} />
      <Not t={t} bas={K(1, "reliably")} metin="No reliable muscle gain in healthy older adults" x={1380} y={750} boyut={32} genislik={480} />
    </>
  );
};

export default S54;
