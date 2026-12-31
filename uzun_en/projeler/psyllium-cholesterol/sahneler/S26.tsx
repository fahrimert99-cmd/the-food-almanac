import React from "react";
import { Baslik, Etiket, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

// Tepsi: ilaç şişesi ile jel bardağı
const S26: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gec = K(1, "First") - 0.15;
  return (
    <>
      <Kamera gorsel="tam/26" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])}>
        <Etiket t={t} bas={K(0, "prescriptions")} capa={[600, 480]} konum={[290, 420]} metin="YOUR PRESCRIPTIONS" renk={RENK.mercan} boyut={30} />
        <Etiket t={t} bas={K(0, "gel")} capa={[1350, 570]} konum={[1650, 420]} metin="THE SAME GEL" renk={RENK.altin} boyut={30} />
      </Kamera>
      <Baslik t={t} bas={K(0, "one timing")} bitis={gec} metin="ONE TIMING DETAIL" x={1180} y={150} boyut={104} renk={RENK.lacivert} hiza="orta" />
      <Ikon t={t} bas={K(0, "timing")} bitis={gec} ad="saat" x={960} y={440} boyut={150} zemin={RENK.altin} />
      <Baslik t={t} bas={K(1, "First")} metin="BUT FIRST" x={1180} y={95} boyut={32} renk={RENK.altin} hiza="orta" font="inter" aralik={8} />
      <Baslik t={t} bas={K(1, "two other")} metin="TWO OTHER THINGS" x={1180} y={185} boyut={104} renk={RENK.koyuYesil} hiza="orta" />
      <Ikon t={t} bas={K(1, "psyllium may")} ad="soru" x={880} y={420} boyut={110} zemin={RENK.yesil} />
      <Ikon t={t} bas={K(1, "may do")} ad="soru" x={1040} y={420} boyut={110} zemin={RENK.koyuYesil} />
    </>
  );
};

export default S26;
