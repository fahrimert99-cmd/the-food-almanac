// Sahne 15 — kavun: tek bütün meyve, yaklaşık %10 yüksek risk; neden olduğu bilinmiyor.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const X = 1500;

const S15: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik;
  return (
    <>
      <Kamera gorsel="tam/15" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1760])}>
        <Etiket t={t} bas={K(0, "whole fruit")} capa={[520, 290]} konum={[190, 160]} metin="WHOLE FRUIT" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "Cantaloupe")} satirlar={b?.satirlar ?? []} x={X} y={230} boyut={118} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "10 percent")} vurgu={`≈ ${b?.vurgu ?? ""}`} not="higher risk · per 3 servings a week" x={X} y={340}
        genislik={500} renk={RENK.mercan} />
      <Ikon t={t} bas={K(1, "don't know")} ad="soru" x={X} y={660} boyut={120} zemin={RENK.lacivert} />
      <Not t={t} bas={K(1, "melon itself")} metin="Cause unknown" x={X} y={750} boyut={44} hiza="orta" agirlik={800} />
      <Not t={t} bas={K(1, "cause")} metin={b?.not ?? ""} x={X} y={820} boyut={30} hiza="orta" />
    </>
  );
};

export default S15;
