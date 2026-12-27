// Sahne 54 — ABD'de fayda daha küçük olabilir: sodyum zaten gıdanın içinde.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S54: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/54" pencere={kameraYolu(t, s.sure, [60, 40, 1800], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "most sodium")} capa={[460, 610]} konum={[300, 870]} metin="SODIUM" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "already")} capa={[920, 430]} konum={[1240, 360]} metin="SODIUM" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "in the food")} capa={[1330, 760]} konum={[1640, 900]} metin="SODIUM" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "may well")} metin="MAYBE SMALLER" x={80} y={150} boyut={88} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "United States")} metin="IN THE U.S." x={80} y={255} boyut={88} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(0, "before it reaches")} metin="BEFORE IT REACHES" x={1860} y={170} boyut={54} renk={RENK.lacivert} hiza="sag" />
      <Baslik t={t} bas={K(0, "your kitchen")} metin="YOUR KITCHEN" x={1860} y={245} boyut={54} renk={RENK.altin} hiza="sag" />
    </>
  );
};

export default S54;
