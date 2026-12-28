// Sahne 35 — yağ, tohumun tamamı değil.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S35: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const iki = s.cumleler[1].bas;
  return (
    <>
      <Kamera gorsel="tam/35" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 22, 1840])}>
        <Etiket t={t} bas={K(0, "few or no lignans")} bitis={iki} capa={[430, 500]} konum={[220, 260]} metin="FEW OR NO LIGNANS" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "none of the gel")} bitis={iki} capa={[430, 760]} konum={[300, 915]} metin="NO GEL-FORMING FIBER" renk={RENK.mercan} />
        <Etiket t={t} bas={iki} capa={[430, 640]} konum={[180, 370]} metin="THE OIL" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "ground seed")} capa={[1500, 520]} konum={[1700, 340]} metin="THE SEED" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "oil")} satirlar={s.meta.baslik!.satirlar} x={1270} y={120} boyut={84} hiza="orta" />
      <Ikon t={t} bas={K(1, "not the same")} ad="carpi" x={765} y={540} boyut={130} zemin={RENK.mercan} />
    </>
  );
};

export default S35;
