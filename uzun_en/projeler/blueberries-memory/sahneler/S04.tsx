// Sahne 4 — kanal adı, ardından yaban mersininin içi.
import React from "react";
import { Baslik, Etiket, Kamera, MARKA, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S04: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tBas = K(1, "Let's start");
  return (
    <>
      <Kamera gorsel="tam/04" pencere={kameraYolu(t, s.sure, [60, 0, 1800], [100, 8, 1720])}>
        <Etiket t={t} bas={K(1, "what is")} capa={[1040, 500]} konum={[1560, 270]} metin="PALE FLESH" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "inside")} capa={[900, 590]} konum={[320, 850]} metin="TINY SEEDS" renk={RENK.lacivert} />
      </Kamera>
      <Baslik t={t} bas={K(0, "The Food Almanac")} bitis={tBas - 0.45} metin={MARKA.filigran} x={960} y={90} boyut={80} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={tBas} metin="INSIDE A BLUEBERRY" x={960} y={90} boyut={80} hiza="orta" renk={RENK.lacivert} />
    </>
  );
};

export const ayar = { filigran: false };

export default S04;
