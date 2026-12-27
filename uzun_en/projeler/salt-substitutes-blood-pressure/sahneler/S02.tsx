// Sahne 2 — "ama": bazıları için riskli, tansiyon ilaçları
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S02: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/02" pencere={kameraYolu(t, s.sure, [0, 10, 1900], [40, 50, 1760])}>
        <Etiket t={t} bas={K(0, "same swap")} capa={[470, 420]} konum={[860, 250]} metin="THE SAME SWAP" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "blood pressure pills")} capa={[800, 680]} konum={[1190, 800]} metin="BLOOD PRESSURE PILLS" renk={RENK.mercan} />
      </Kamera>
      <Ikon t={t} bas={K(0, "risky")} ad="uyari" x={1520} y={230} boyut={130} zemin={RENK.mercan} />
      <Baslik t={t} bas={K(0, "some people") - 0.1} metin={s.meta.baslik!.satirlar[0]} x={1520} y={410} boyut={140} hiza="orta" renk={RENK.lacivert} />
      <Not t={t} bas={K(0, "some people")} metin="for some people" x={1520} y={500} genislik={600} hiza="orta" boyut={40} />
      <Not t={t} bas={K(0, "risky")} metin="IT CAN BE RISKY" x={1520} y={565} genislik={600} hiza="orta" boyut={42} renk={RENK.mercan} agirlik={800} />
    </>
  );
};

export default S02;
