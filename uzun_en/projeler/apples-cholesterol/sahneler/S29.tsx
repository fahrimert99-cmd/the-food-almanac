// Sahne 29 — toz miktarı ile iki elmanın lifi yan yana.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S29: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/29" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        <Etiket t={t} bas={K(0, "large")} capa={[880, 330]} konum={[380, 250]} metin="PECTIN POWDER" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "two apples")} capa={[1300, 750]} konum={[1640, 720]} metin="APPLE" renk={RENK.yesil} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "amount")} vurgu="15 g" not="pectins a day in the powder trial" x={270} y={430} genislik={400} />
      <VurguRozet t={t} bas={K(1, "less than")} vurgu="<4 g" not="all soluble fiber from two apples" x={1640} y={300} genislik={400} renk={RENK.yesil} />
      <Baslik t={t} bas={K(2, "don't describe")} metin="POWDER IS NOT FRUIT" x={960} y={95} boyut={76} hiza="orta" renk={RENK.lacivert} />
    </>
  );
};

export default S29;
