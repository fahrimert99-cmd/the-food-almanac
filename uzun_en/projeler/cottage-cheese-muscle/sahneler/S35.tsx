// Sahne 35 — tuğla (protein) + dambıl (kuvvet çalışması): ikisi birden.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S35: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tPr = K(1, "Protein"), tSt = K(1, "strength"), tBoth = K(2, "both"), tSon = K(3, "That study");
  return (
    <>
      <Kamera gorsel="tam/35" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        <Etiket t={t} bas={tPr} capa={[520, 480]} konum={[330, 270]} metin="PROTEIN = BRICKS" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "food")} bitis={tPr - 0.2} capa={[1110, 650]} konum={[960, 880]} metin="FOOD" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "exercise")} bitis={tPr - 0.2} capa={[1500, 520]} konum={[1640, 270]} metin="EXERCISE" renk={RENK.yesil} />
        <Etiket t={t} bas={tSt} capa={[1440, 500]} konum={[1540, 270]} metin="TRAINING = SIGNAL" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "never")} bitis={tBoth - 0.2} metin="NEVER FOOD OR EXERCISE" x={960} y={140} boyut={82} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={tBoth} bitis={tSon - 0.2} metin="YOU WANT BOTH" x={960} y={140} boyut={104} renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={K(3, "very frail")} metin="EVEN VERY FRAIL PEOPLE" x={960} y={110} boyut={80} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(3, "gained")} metin="GAINED STRENGTH" x={960} y={215} boyut={80} renk={RENK.koyuYesil} hiza="orta" />
    </>
  );
};

export default S35;
