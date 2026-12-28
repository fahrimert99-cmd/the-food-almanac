// Sahne 2 — terazi: tek deneme ile havuzlanmış ortalama.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S02: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/02" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 30, 1800])}>
        <Etiket t={t} bas={0.15} capa={[470, 640]} konum={[280, 400]} metin="ONE TRIAL" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "many trials")} capa={[1450, 690]} konum={[1640, 400]} metin="MANY TRIALS" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "average drop")} metin="AVERAGE DROP:" x={1660} y={830} boyut={52} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "far smaller")} metin="FAR SMALLER" x={1660} y={912} boyut={72} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S02;
