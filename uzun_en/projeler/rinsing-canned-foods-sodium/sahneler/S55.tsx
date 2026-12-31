// Sahne 55 — konserve makul bir seçim; otlu fasulye kâsesi.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S55: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const son = K(2, "If cans") - 0.15;
  return (
    <>
      <Kamera gorsel="tam/55" pencere={kameraYolu(t, s.sure, [70, 40, 1780], [0, 0, 1920])}>
        <Etiket t={t} bas={K(1, "rinsed beans")} bitis={son} capa={[720, 570]} konum={[280, 620]} metin="RINSED BEANS" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(1, "herbs")} bitis={son} capa={[800, 420]} konum={[300, 320]} metin="FAVORITE HERBS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "very good place")} bitis={son} capa={[1280, 730]} konum={[1610, 760]} metin="A GOOD START" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "sensible")} bitis={son} metin="SENSIBLE + AFFORDABLE" x={760} y={125} boyut={90} renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={K(2, "vegetables")} metin="VEGETABLES ON YOUR PLATE?" x={700} y={95} boyut={54} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(2, "keep using")} metin="KEEP USING THEM" x={700} y={180} boyut={84} renk={RENK.koyuYesil} hiza="orta" />
    </>
  );
};

export default S55;
