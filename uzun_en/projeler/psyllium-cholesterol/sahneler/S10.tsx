// Sahne 10 — ince lifler aynı etkiyi göstermedi; kavanozdaki içerik önemli.
import React from "react";
import { Baslik, Etiket, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S10: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t1 = K(1, "So one") - 0.1, t2 = K(2, "The ingredient") - 0.1;
  return (
    <>
      <Kamera gorsel="tam/10" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        <Etiket t={t} bas={K(1, "fiber powder")} bitis={t2} capa={[1500, 560]} konum={[1740, 270]} metin="NOT EQUAL" renk={RENK.mercan} />
        <Etiket t={t} bas={K(2, "jar")} capa={[560, 520]} konum={[280, 200]} metin="WHAT'S INSIDE?" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "Thin")} bitis={t1} metin="THIN SOLUBLE FIBERS" x={1330} y={130} boyut={70} renk={RENK.lacivert} hiza="orta" />
      <Not t={t} bas={K(0, "vanish")} bitis={K(0, "haven't") - 0.1} metin="vanish into a drink" x={1330} y={185} boyut={38} hiza="orta" genislik={700} />
      <Not t={t} bas={K(0, "haven't")} bitis={t1} metin="haven't shown the same effect" x={1330} y={185} boyut={38} hiza="orta" renk={RENK.mercan} agirlik={800} genislik={700} />
      <Baslik t={t} bas={t1 + 0.35} bitis={t2} metin="NO SIMPLE SWAP" x={1250} y={150} boyut={80} renk={RENK.mercan} hiza="orta" />
      <Baslik t={t} bas={t2 + 0.4} metin="THE INGREDIENT" x={1310} y={110} boyut={72} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(2, "matters")} metin="MATTERS" x={1310} y={200} boyut={72} renk={RENK.koyuYesil} hiza="orta" />
    </>
  );
};

export default S10;
