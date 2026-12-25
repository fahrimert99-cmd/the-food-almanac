// Sahne 4 — kanal adı ve "patatesin içinde ne var".
import React from "react";
import { Etiket, Kamera, Baslik, MARKA, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S04: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tLet = K(1, "Let's");
  return (
    <>
      <Kamera gorsel="tam/04" pencere={kameraYolu(t, s.sure, [20, 0, 1880], [70, 10, 1780])}>
        <Etiket t={t} bas={K(1, "inside")} capa={[810, 600]} konum={[250, 800]} metin="INSIDE" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "potato")} capa={[1230, 370]} konum={[1700, 340]} metin="POTATO" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "The Food Almanac")} bitis={tLet - 0.1} metin={MARKA.filigran} x={960} y={105} boyut={90} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "what is")} metin="WHAT'S INSIDE?" x={960} y={105} boyut={90} hiza="orta" renk={RENK.lacivert} />
    </>
  );
};

export const ayar = { filigran: false };

export default S04;
