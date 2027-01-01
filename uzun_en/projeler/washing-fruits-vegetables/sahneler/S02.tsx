// Sahne 2 — başka çalışma sirkeyi önde buldu; karbonat yönteminin bir pürüzü var.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S02: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gec = K(1, "And") - 0.1;
  return (
    <>
      <Kamera gorsel="tam/02" pencere={kameraYolu(t, s.sure, [40, 22, 1840], [100, 56, 1730])}>
        <Etiket t={t} bas={K(1, "baking soda")} capa={[880, 690]} konum={[800, 370]} metin="BAKING SODA" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "another study")} bitis={gec} metin="ANOTHER STUDY" x={960} y={95} boyut={34} hiza="orta"
        renk={RENK.altin} font="inter" aralik={8} />
      <Baslik t={t} bas={K(0, "vinegar ahead")} bitis={gec} metin="VINEGAR AHEAD" x={960} y={190} boyut={112} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "has a catch")} metin="THERE'S A CATCH" x={960} y={170} boyut={110} hiza="orta" renk={RENK.mercan} />
      <Ikon t={t} bas={K(1, "catch")} ad="soru" x={1470} y={170} zemin={RENK.mercan} boyut={104} />
    </>
  );
};

export default S02;
