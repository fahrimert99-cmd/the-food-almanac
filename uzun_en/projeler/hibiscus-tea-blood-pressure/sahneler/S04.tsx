// Sahne 4 — kanal adı, ardından roselle bitkisi.
import React from "react";
import { Baslik, Kamera, MARKA, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

// filigran gizli: kanal adı zaten büyük yazılıyor
export const ayar = { filigran: false };

const S04: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAd = K(0, "The Food Almanac"), tBitki = K(1, "plant");
  const son = K(1, "Let's") - 0.1;
  return (
    <>
      <Kamera gorsel="tam/04" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1830])} />
      <Baslik t={t} bas={tAd} bitis={son} metin={MARKA.filigran} x={1370} y={500} boyut={104} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={tBitki} metin={s.meta.baslik!.satirlar[0]} x={1370} y={480} boyut={200} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={tBitki + 0.3} metin={s.meta.baslik!.not!} x={1370} y={620} boyut={40} hiza="orta" genislik={800} />
    </>
  );
};

export default S04;
