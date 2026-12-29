// Sahne 3: karton ve kemiği destekleyenler.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S03: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/03" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        <Etiket t={t} bas={K(0, "carton")} capa={[1110, 420]} konum={[1500, 260]} metin="CHECK THE CARTON" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "support")} capa={[660, 760]} konum={[240, 915]} metin="YOGURT" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "support") + 0.2} capa={[1520, 780]} konum={[1610, 480]} metin="WALKING SHOES" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "By the end")} metin="BY THE END" x={80} y={180} boyut={30} renk={RENK.altin} font="inter" aralik={6} />
      <Baslik t={t} bas={K(0, "what to check")} metin="WHAT TO CHECK" x={76} y={270} boyut={88} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "what does support")} metin="WHAT HELPS BONES" x={76} y={375} boyut={76} renk={RENK.koyuYesil} />
    </>
  );
};

export default S03;
