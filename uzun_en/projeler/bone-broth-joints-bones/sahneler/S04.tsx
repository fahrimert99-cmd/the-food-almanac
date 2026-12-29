// Sahne 4: kanal adı, sonra ocaktaki tencere.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, MARKA, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S04: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const gecis = c[1].bas - 0.15;
  return (
    <>
      <Kamera gorsel="tam/04" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 40, 1780])}>
        <Etiket t={t} bas={K(1, "bones")} capa={[390, 740]} konum={[210, 520]} metin="BONES" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "simmering water")} capa={[1010, 495]} konum={[1590, 590]} metin="SIMMERING WATER" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "This is")} bitis={gecis} metin="THIS IS" x={90} y={230} boyut={30} renk={RENK.altin} font="inter" aralik={8} />
      <Baslik t={t} bas={K(0, "The Food")} bitis={gecis} metin={MARKA.filigran} x={86} y={320} boyut={76} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "what actually happens")} metin="WHAT HAPPENS" x={86} y={220} boyut={84} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "for hours")} metin="FOR HOURS?" x={86} y={320} boyut={84} renk={RENK.koyuYesil} />
      <Ikon t={t} bas={K(1, "hours")} ad="saat" x={500} y={320} zemin={RENK.altin} />
    </>
  );
};

export default S04;
