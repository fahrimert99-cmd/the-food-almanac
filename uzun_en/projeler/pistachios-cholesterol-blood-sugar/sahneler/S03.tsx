// Sahne 3 — iki paket ve ölçü kabı: kaç tane, ne zaman, hangisi.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S03: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tn = K(0, "when"), tb = K(0, "which bag");
  return (
    <>
      <Kamera gorsel="tam/03" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 56, 1820])}>
        <Etiket t={t} bas={K(0, "how many")} capa={[965, 875]} konum={[300, 880]} metin="HOW MANY?" renk={RENK.altin} boyut={38} />
        <Ikon t={t} bas={tn} ad="saat" x={710} y={440} boyut={150} zemin={RENK.lacivert} />
        <Baslik t={t} bas={tn + 0.1} metin="WHEN?" x={710} y={610} boyut={96} hiza="orta" renk={RENK.lacivert} />
        <Ikon t={t} bas={tb} ad="soru" x={1215} y={440} boyut={150} zemin={RENK.yesil} />
        <Baslik t={t} bas={tb + 0.1} metin="WHICH BAG?" x={1215} y={610} boyut={72} hiza="orta" renk={RENK.koyuYesil} />
      </Kamera>
    </>
  );
};

export default S03;
