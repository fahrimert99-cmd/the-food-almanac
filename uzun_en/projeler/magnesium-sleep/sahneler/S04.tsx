// Sahne 4: kiler rafı, kanal adı ve konuya giriş
import React from "react";
import { Baslik, Etiket, Kamera, MARKA, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S04: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t2 = K(1, "Let's start");
  return (
    <>
      <Kamera gorsel="tam/04" pencere={kameraYolu(t, s.sure, [50, 30, 1820], [0, 0, 1920])}>
        <Etiket t={t} bas={K(1, "what")} capa={[520, 560]} konum={[250, 890]} metin="PUMPKIN SEEDS" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "magnesium")} capa={[890, 560]} konum={[760, 890]} metin="ALMONDS" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "actually")} capa={[1140, 620]} konum={[1230, 890]} metin="BLACK BEANS" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(1, "does")} capa={[1560, 600]} konum={[1690, 890]} metin="SPINACH" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "The Food")} bitis={t2 - 0.15} metin={MARKA.ad.toUpperCase()} x={960} y={122} boyut={108} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={t2} metin="WHAT MAGNESIUM DOES" x={960} y={122} boyut={92} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S04;
