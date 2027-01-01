// Sahne 35 — "kolaya özgü bir şey" fikri tam oturmuyor; net mekanizma yok.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S35: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/35" pencere={kameraYolu(t, s.sure, [90, 40, 1760], [30, 10, 1880])}>
        <Etiket t={t} bas={K(0, "special")} capa={[860, 420]} konum={[470, 350]} metin="SOMETHING SPECIAL?" renk={RENK.mercan} />
      </Kamera>
      <Ikon t={t} bas={K(0, "blame")} ad="soru" x={440} y={500} zemin={RENK.altin} boyut={130} />
      <Baslik t={t} bas={K(1, "no clear")} metin="NO CLEAR" x={1645} y={210} boyut={100} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(1, "mechanism")} metin="MECHANISM" x={1645} y={320} boyut={100} renk={RENK.koyuYesil} hiza="orta" />
    </>
  );
};

export default S35;
