// Sahne 2 — iki kâse solda; "yıkama değil" sağda, sonra kâseler etiketlenir.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S02: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/02" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 25, 1800])}>
        <Etiket t={t} bas={K(0, "brown rice")} capa={[840, 560]} konum={[1180, 720]} metin="BROWN RICE" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "white")} capa={[400, 570]} konum={[780, 350]} metin="WHITE RICE" renk={RENK.lacivert} />
      </Kamera>
      <Ikon t={t} bas={K(0, "not rinsing")} ad="carpi" x={1500} y={180} boyut={130} zemin={RENK.mercan} />
      <BaslikBlok t={t} bas={K(0, "not rinsing")} satirlar={s.meta.baslik!.satirlar} x={1500} y={340} boyut={130} hiza="orta" />
    </>
  );
};

export default S02;
