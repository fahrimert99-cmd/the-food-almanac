// Sahne 3 — vaat: yanına ne koymalı, tatlı patates gerçekten kazanır mı.
import React from "react";
import { Etiket, Kamera, Baslik, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S03: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tWhether = K(0, "whether");
  return (
    <>
      <Kamera gorsel="tam/03" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1820])}>
        <Etiket t={t} bas={K(0, "beside it")} capa={[1250, 690]} konum={[1660, 880]} metin="PROTEIN" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "beside it") + 0.25} capa={[1380, 400]} konum={[1710, 250]} metin="SALAD" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "sweet potatoes")} capa={[780, 570]} konum={[640, 890]} metin="SWEET POTATO" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "really win")} capa={[480, 440]} konum={[260, 240]} metin="WHITE POTATO" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "what to put")} bitis={tWhether - 0.15} metin="WHAT GOES BESIDE IT?" x={960} y={120} boyut={86} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={tWhether} metin="DO SWEET POTATOES WIN?" x={900} y={120} boyut={86} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S03;
