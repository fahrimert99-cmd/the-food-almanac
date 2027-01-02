// Sahne 4 — bostanda karpuz: kanal selamı ve neden merak edildiği.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, MARKA, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S04: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  return (
    <>
      <Kamera gorsel="tam/04" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [90, 40, 1760])}>
        <Etiket t={t} bas={K(1, "inside a watermelon")} capa={[1020, 520]} konum={[1585, 240]} metin="WHAT'S INSIDE?" renk={RENK.mercan} boyut={34} />
        <Etiket t={t} bas={K(1, "summer fruit")} capa={[760, 700]} konum={[320, 880]} metin="SUMMER FRUIT" renk={RENK.yesil} boyut={34} />
      </Kamera>
      <Baslik t={t} bas={K(0, "The Food")} bitis={c[1].bas + 0.2} metin={MARKA.ad.toUpperCase()} x={960} y={84} boyut={72} hiza="orta"
        renk={RENK.lacivert} />
      <Ikon t={t} bas={K(1, "curious")} ad="soru" x={1700} y={420} boyut={120} zemin={RENK.altin} />
    </>
  );
};

export default S04;
