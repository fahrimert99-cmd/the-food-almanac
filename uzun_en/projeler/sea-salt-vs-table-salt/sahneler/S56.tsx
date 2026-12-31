// Sahne 56 — özet: iyot eksikliği ve sodyumun asıl kaynağı.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S56: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const gecis = c[1].bas - 0.15;
  return (
    <>
      <Kamera gorsel="tam/56" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [48, 27, 1824])}>
        <Etiket t={t} bas={K(1, "packaged")} capa={[1125, 390]} konum={[1570, 290]} metin="PACKAGED FOOD" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "restaurant")} capa={[1420, 700]} konum={[1610, 820]} metin="RESTAURANT FOOD" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "not in your shaker")} capa={[465, 660]} konum={[260, 320]} metin="NOT YOUR SHAKER" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "specialty salts")} bitis={gecis} metin="MANY SPECIALTY SALTS:" x={90} y={130} boyut={70} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "not iodized")} bitis={gecis} metin="NOT IODIZED" x={90} y={232} boyut={104} renk={RENK.mercan} />
      <Baslik t={t} bas={K(1, "most sodium")} metin="MOST SODIUM HIDES IN" x={90} y={120} boyut={76} renk={RENK.koyuYesil} />
    </>
  );
};

export default S56;
