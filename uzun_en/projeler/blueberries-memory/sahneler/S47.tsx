// Sahne 47 — tek meyve değil, tüm tabak.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S47: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const t2 = c[2].bas;
  return (
    <>
      <Kamera gorsel="tam/47" pencere={kameraYolu(t, s.sure, [30, 20, 1860], [0, 5, 1915])}>
        <Etiket t={t} bas={K(2, "vegetables")} capa={[330, 330]} konum={[250, 120]} metin="VEGETABLES" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "fish")} capa={[900, 500]} konum={[900, 290]} metin="FISH" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "beans")} capa={[1130, 850]} konum={[1420, 915]} metin="BEANS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "nuts")} capa={[700, 790]} konum={[370, 915]} metin="NUTS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "fruit")} capa={[1530, 450]} konum={[1710, 370]} metin="FRUIT" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "food")} bitis={c[1].bas + 0.3} metin="FOOD STILL MATTERS" x={1420} y={170} boyut={80} renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={K(1, "one berry")} bitis={t2 - 0.1} metin="ONE BERRY CAN'T" x={1420} y={130} boyut={76} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(1, "carry")} bitis={t2 - 0.1} metin="CARRY IT ALL" x={1420} y={230} boyut={76} renk={RENK.mercan} hiza="orta" />
      <Baslik t={t} bas={K(2, "whole plate")} metin="YOUR WHOLE PLATE" x={1400} y={170} boyut={80} renk={RENK.koyuYesil} hiza="orta" />
    </>
  );
};

export default S47;
