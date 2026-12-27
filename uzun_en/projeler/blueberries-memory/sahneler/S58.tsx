// Sahne 58 — diyabet: karbonhidrat sayımı; ilacın yerine yiyecek koyma.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S58: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const gecis = c[1].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/58" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 10, 1860])}>
        <Etiket t={t} bas={K(0, "blueberries")} capa={[1210, 340]} konum={[1670, 260]} metin="BLUEBERRIES" renk={RENK.altin} boyut={32} />
        <Etiket t={t} bas={K(0, "carbohydrates")} capa={[1420, 500]} konum={[1660, 450]} metin="COUNT AS CARBS" renk={RENK.yesil} boyut={32} />
        <Etiket t={t} bas={K(1, "medicine")} capa={[1120, 750]} konum={[960, 895]} metin="PRESCRIBED MEDICINE" renk={RENK.mercan} boyut={32} />
      </Kamera>
      <Baslik t={t} bas={K(0, "diabetes") - 0.2} bitis={gecis} metin="WITH DIABETES" x={960} y={84} boyut={92} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(1, "never swap")} metin="NEVER SWAP FOOD FOR MEDICINE" x={960} y={84} boyut={80} renk={RENK.mercan} hiza="orta" />
    </>
  );
};

export default S58;
