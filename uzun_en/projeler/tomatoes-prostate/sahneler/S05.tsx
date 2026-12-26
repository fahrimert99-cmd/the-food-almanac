// Sahne 5 — likopen ve diğer kaynakları.
import React from "react";
import { Baslik, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S05: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/05" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 20, 1830])}>
        <Etiket t={t} bas={K(1, "watermelon")} capa={[900, 530]} konum={[1210, 470]} metin="WATERMELON" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "guava")} capa={[300, 830]} konum={[140, 910]} metin="GUAVA" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "apricots")} capa={[890, 800]} konum={[1210, 800]} metin="APRICOTS" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "tomato products")} capa={[540, 270]} konum={[880, 150]} metin="TOMATO PRODUCTS" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "lycopene")} metin={b.satirlar[0]} x={1550} y={210} boyut={140} hiza="orta" renk={RENK.mercan} />
      <Not t={t} bas={K(0, "plant pigment")} metin={b.not!} x={1550} y={300} boyut={34} hiza="orta" genislik={620} agirlik={800} />
      <VurguRozet t={t} bas={K(0, "carotenoid")} bitis={K(1, "watermelon") - 0.2} vurgu="CAROTENOID" not="family" x={1550} y={430}
        boyut={66} renk={RENK.koyuYesil} genislik={440} />
      <VurguRozet t={t} bas={K(1, "main source")} vurgu="MAIN SOURCE" not="tomato products, in the U.S." x={1580} y={560}
        boyut={68} renk={RENK.koyuYesil} genislik={460} />
    </>
  );
};

export default S05;
