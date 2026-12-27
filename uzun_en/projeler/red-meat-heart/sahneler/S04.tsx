// Sahne 4 — kanal tanıtımı, sonra iki tanım: kırmızı et ve işlenmiş et.
import React from "react";
import { Baslik, Etiket, Kamera, MARKA, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S04: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  return (
    <>
      <Kamera gorsel="tam/04" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        <Etiket t={t} bas={K(1, "red meat")} capa={[540, 380]} konum={[540, 215]} metin="RED MEAT?" renk={RENK.mercan} boyut={40} />
        <Etiket t={t} bas={K(1, "processed")} capa={[1330, 660]} konum={[1420, 330]} metin="PROCESSED?" renk={RENK.lacivert} boyut={40} />
      </Kamera>
      <Baslik t={t} bas={K(0, "The Food")} bitis={c[1].bas - 0.2} metin={MARKA.ad.toUpperCase()} x={960} y={160} boyut={110}
        renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={K(1, "clear about")} metin="WHAT COUNTS?" x={960} y={105} boyut={88} renk={RENK.lacivert} hiza="orta" />
    </>
  );
};

export const ayar = { filigran: false };

export default S04;
