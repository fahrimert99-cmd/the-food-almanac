// Sahne 17 — alt grup bulguları ipucu; çalışmayı üretici finanse etti.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S17: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = K(2, "funded");
  return (
    <>
      <Kamera gorsel="tam/17" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 50, 1780])}>
        <Etiket t={t} bas={K(2, "company")} capa={[360, 640]} konum={[330, 250]} metin="THE MAKER" renk={RENK.mercan} />
        <Etiket t={t} bas={K(2, "product")} capa={[840, 330]} konum={[1110, 180]} metin="ITS PRODUCT" renk={RENK.altin} />
      </Kamera>
      <Ikon t={t} bas={K(0, "subgroup")} bitis={K(2, "company")} ad="soru" x={1470} y={390} boyut={130} zemin={RENK.altin} />
      <Not t={t} bas={K(0, "hints")} bitis={K(2, "company")} metin="Subgroup findings: only hints" x={1470} y={480} hiza="orta" genislik={700} boyut={40} agirlik={800} />
      <Ikon t={t} bas={K(1, "worth knowing")} bitis={b} ad="uyari" x={1470} y={660} boyut={110} zemin={RENK.lacivert} />
      <Baslik t={t} bas={b} metin={s.meta.baslik!.satirlar[0]} x={1400} y={430} boyut={180} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={b + 0.18} metin={s.meta.baslik!.satirlar[1]} x={1400} y={630} boyut={180} renk={RENK.mercan} hiza="orta" />
      <Not t={t} bas={K(2, "study")} metin="The company that made the product" x={1400} y={770} hiza="orta" genislik={780} />
    </>
  );
};

export default S17;
