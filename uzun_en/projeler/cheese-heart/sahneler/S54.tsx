import React from "react";
import { Baslik, BaslikBlok, Etiket, Ikon, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

// Güvenlik notu: MAO inhibitörleri ve olgun peynir
const S54: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const sor = K(2, "Ask your") - 0.2;
  return (
    <>
      <Kamera gorsel="tam/54" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1820])}>
        <Etiket t={t} bas={K(1, "antidepressants")} capa={[800, 560]} konum={[950, 320]} metin="SOME OLDER DRUGS" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "aged cheese")} capa={[430, 480]} konum={[340, 270]} metin="AGED CHEESE" renk={RENK.altin} />
      </Kamera>
      <Ikon t={t} bas={K(0, "safety")} ad="uyari" x={1500} y={200} boyut={130} zemin={RENK.altin} />
      <Baslik t={t} bas={K(0, "safety")} metin="SAFETY NOTES" x={1500} y={350} boyut={90} hiza="orta" renk={RENK.lacivert} />
      <BaslikBlok t={t} bas={K(1, "MAO")} bitis={sor} satirlar={["MAO", "INHIBITORS"]} x={1500} y={520} boyut={110} hiza="orta" />
      <Not t={t} bas={K(1, "react")} bitis={sor} metin="Can react dangerously with aged cheese" x={1500} y={730} boyut={38} hiza="orta" genislik={640} renk={RENK.mercan} agirlik={800} />
      <BaslikBlok t={t} bas={K(2, "Ask your")} satirlar={s.meta.baslik!.satirlar} x={1500} y={530} boyut={110} hiza="orta" />
      <Not t={t} bas={K(2, "if you take")} metin="If you take one" x={1500} y={750} boyut={42} hiza="orta" genislik={640} agirlik={800} />
    </>
  );
};
export default S54;
