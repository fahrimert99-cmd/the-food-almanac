import React from "react";
import { Baslik, Etiket, Kamera, MARKA, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S04: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  return (
    <>
      <Kamera gorsel="tam/04" pencere={kameraYolu(t, s.sure, [40, 20, 1840], [130, 70, 1690])}>
        <Etiket t={t} bas={K(1, "whey")} capa={[1270, 540]} konum={[800, 750]} metin="WHEY POWDER" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "The Food")} metin={MARKA.ad.toUpperCase()} x={1310} y={250} boyut={70} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={c[1].bas} metin="LET'S START" x={1310} y={765} boyut={28} hiza="orta" renk={RENK.altin} font="inter" aralik={7} />
      <Baslik t={t} bas={K(1, "what whey")} metin="WHAT IS WHEY?" x={1310} y={845} boyut={84} hiza="orta" renk={RENK.lacivert} />
    </>
  );
};

export default S04;
