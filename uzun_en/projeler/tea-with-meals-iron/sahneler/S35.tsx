// Sahne 35 — en önemli nokta: düşük demir yavaş kanama işareti olabilir.
import React from "react";
import { BaslikBlok, Baslik, Ikon, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const X = 1500;

const S35: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const bit = K(1, "not just") - 0.25;
  return (
    <>
      <Kamera gorsel="tam/35" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1820])} />
      <Ikon t={t} bas={K(0, "most important")} ad="uyari" x={X} y={170} boyut={104} zemin={RENK.altin} />
      <Baslik t={t} bas={K(0, "most important")} metin="THE KEY POINT" x={X} y={288} boyut={70} hiza="orta" renk={RENK.lacivert} />

      <Not t={t} bas={K(1, "older adults")} bitis={bit} metin="IN OLDER ADULTS" x={X} y={390} hiza="orta" boyut={34} agirlik={800} renk={RENK.altin} genislik={600} />
      <Baslik t={t} bas={K(1, "low iron")} bitis={bit} metin="LOW IRON" x={X} y={500} boyut={92} hiza="orta" renk={RENK.lacivert} />
      <Not t={t} bas={K(1, "can be a sign")} bitis={bit} metin="can be a sign of" x={X} y={562} hiza="orta" boyut={36} genislik={600} />
      <Baslik t={t} bas={K(1, "slow bleeding")} bitis={bit} metin="SLOW BLEEDING" x={X} y={675} boyut={92} hiza="orta" renk={RENK.mercan} />
      <Not t={t} bas={K(1, "digestive")} bitis={bit} metin="in the digestive tract" x={X} y={740} hiza="orta" boyut={36} agirlik={800} genislik={600} />

      <BaslikBlok t={t} bas={K(1, "not just")} satirlar={s.meta.baslik!.satirlar} x={X} y={500} boyut={130} hiza="orta" />
      <Not t={t} bas={K(1, "diet problem")} metin="not just a diet problem" x={X} y={735} hiza="orta" boyut={38} agirlik={800} genislik={700} />
    </>
  );
};

export default S35;
