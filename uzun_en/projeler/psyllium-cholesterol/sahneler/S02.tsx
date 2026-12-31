import React from "react";
import { Baslik, Etiket, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S02: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tYol = K(0, "taking it"), tTeh = K(0, "dangerous");
  return (
    <>
      <Kamera gorsel="tam/02" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [25, 0, 1870])}>
        <Etiket t={t} bas={K(0, "fiber")} capa={[700, 370]} konum={[300, 500]} metin="THE KIND OF FIBER" renk={RENK.altin} />
        <Etiket t={t} bas={tYol} capa={[700, 800]} konum={[270, 800]} metin="HOW YOU TAKE IT" renk={RENK.lacivert} />
      </Kamera>
      <Baslik t={t} bas={K(0, "kind")} bitis={tYol - 0.1} metin="THE KIND MATTERS" x={800} y={72} boyut={72} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "wrong way")} bitis={tTeh - 0.15} metin="THE WRONG WAY" x={800} y={72} boyut={72} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={tTeh - 0.1} metin="CAN BE DANGEROUS" x={800} y={72} boyut={72} hiza="orta" renk={RENK.mercan} />
      <Ikon t={t} bas={tTeh} ad="uyari" x={950} y={640} boyut={140} zemin={RENK.mercan} />
    </>
  );
};

export default S02;
