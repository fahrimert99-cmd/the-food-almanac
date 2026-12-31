// Sahne 19 — çok fazla sodyum; mineraller için daha iyi kaynaklar.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S19: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tIyi = c[2].bas;
  return (
    <>
      <Kamera gorsel="tam/19" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 10, 1860])}>
        <Etiket t={t} bas={K(0, "more sodium")} bitis={tIyi - 0.2} capa={[550, 570]} konum={[430, 380]} metin="TOO MUCH SODIUM" renk={RENK.mercan} />
        <Etiket t={t} bas={K(2, "Vegetables")} capa={[1120, 320]} konum={[760, 270]} metin="VEGETABLES" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "beans")} capa={[1190, 605]} konum={[900, 450]} metin="BEANS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "nuts")} capa={[1310, 610]} konum={[1310, 960 - 70]} metin="NUTS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "dairy")} capa={[1540, 560]} konum={[1700, 890]} metin="DAIRY" renk={RENK.yesil} />
      </Kamera>
      <Ikon t={t} bas={K(1, "not a practical")} bitis={tIyi - 0.2} ad="carpi" x={470} y={110} zemin={RENK.mercan} />
      <Baslik t={t} bas={K(1, "not a practical")} bitis={tIyi - 0.2} metin="NOT A PRACTICAL SUPPLEMENT" x={540} y={110} boyut={72} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(2, "far better")} metin="BETTER PLACES TO LOOK" x={960} y={105} boyut={82} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S19;
