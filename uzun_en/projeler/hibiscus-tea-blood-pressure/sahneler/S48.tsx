// Sahne 48 — içindekiler listesini kontrol et.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S48: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const son = K(3, "Look");
  return (
    <>
      <Kamera gorsel="tam/48" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 20, 1830])}>
        <Etiket t={t} bas={K(1, "ingredients")} capa={[560, 520]} konum={[900, 700]} metin="TEA BAGS" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "some hibiscus")} capa={[1190, 300]} konum={[850, 190]} metin="HIBISCUS" renk={RENK.mercan} />
        <Etiket t={t} bas={K(2, "red herbal blends")} capa={[1530, 710]} konum={[1150, 850]} metin="OTHER INGREDIENTS" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(1, "Check")} metin="CHECK THE LABEL" x={60} y={100} boyut={76} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(2, "much smaller")} bitis={son} metin="MAYBE MUCH LESS" x={1860} y={170} boyut={60} renk={RENK.mercan} hiza="sag" />
      <Baslik t={t} bas={K(3, "first")} metin="FIRST OR ONLY" x={1860} y={170} boyut={76} renk={RENK.koyuYesil} hiza="sag" />
      <Ikon t={t} bas={K(3, "only ingredient")} ad="onay" x={1800} y={270} boyut={84} />
    </>
  );
};

export default S48;
