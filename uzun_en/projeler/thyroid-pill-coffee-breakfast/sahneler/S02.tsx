// Sahne 2 — su, saat, kahve: "ne kadar sonra?"
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S02: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const soru = c[1].bas;
  return (
    <>
      <Kamera gorsel="tam/02" pencere={kameraYolu(t, s.sure, [20, 12, 1880], [70, 40, 1780])}>
        <Etiket t={t} bas={K(0, "coffee came later")} capa={[1470, 660]} konum={[1540, 330]} metin="COFFEE, LATER" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "plain water")} capa={[485, 600]} konum={[370, 330]} metin="PLAIN WATER" renk={RENK.yesil} />
        <Ikon t={t} bas={K(1, "how much")} ad="soru" x={960} y={668} boyut={130} zemin={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "looked much like")} bitis={soru - 0.15} metin="MUCH LIKE WATER" x={960} y={140} boyut={90} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "how much later")} metin="HOW MUCH LATER?" x={960} y={140} boyut={100} hiza="orta" renk={RENK.lacivert} />
    </>
  );
};

export default S02;
