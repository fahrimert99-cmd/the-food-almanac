// Sahne 21 — bir raf ürünü: bardak başına 9 g; evde sayı bilinmez.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S21: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  const tEv = K(1, "At home");
  return (
    <>
      <Kamera gorsel="tam/21" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1820])}>
        <Etiket t={t} bas={K(0, "reduced sodium")} capa={[890, 330]} konum={[1000, 130]} metin="REDUCED SODIUM" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(0, "chicken bone")} capa={[880, 600]} konum={[1010, 900]} metin="CHICKEN BONE BROTH" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "per cup")} capa={[380, 640]} konum={[230, 330]} metin="1 CUP" renk={RENK.lacivert} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "One")} satirlar={b.satirlar} x={1570} y={200} boyut={100} hiza="orta" />
      <Not t={t} bas={K(0, "American shelves")} metin="on American shelves" x={1570} y={265} hiza="orta" genislik={500} boyut={30} />
      <VurguRozet t={t} bas={K(0, "9")} vurgu={b.vurgu!} not={b.not} x={1570} y={330} boyut={130} genislik={400} />
      <Not t={t} bas={tEv} metin="AT HOME" x={1570} y={630} hiza="orta" genislik={500} boyut={34} agirlik={800} renk={RENK.altin} />
      <Ikon t={t} bas={K(1, "no way")} ad="soru" x={1570} y={750} boyut={120} zemin={RENK.mercan} />
      <Not t={t} bas={K(1, "your number")} metin="Usually unknown" x={1570} y={835} hiza="orta" genislik={520} boyut={34} agirlik={800} />
    </>
  );
};

export default S21;
