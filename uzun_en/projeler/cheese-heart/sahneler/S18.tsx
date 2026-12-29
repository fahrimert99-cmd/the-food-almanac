// Sahne 18 — hikâyenin öteki yarısı: aynı deneme peyniri başka yiyeceklerle de kıyasladı.
import React from "react";
import { Baslik, Etiket, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S18: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/18" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1810])}>
        <Etiket t={t} bas={K(1, "cheese")} capa={[700, 560]} konum={[620, 340]} metin="CHEESE" renk={RENK.altin} boyut={34} />
        <Etiket t={t} bas={K(1, "diets")} capa={[1330, 620]} konum={[1100, 420]} metin="BREAD" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "built")} capa={[1580, 450]} konum={[1340, 270]} metin="OIL" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "other foods")} capa={[1370, 815]} konum={[1700, 890]} metin="SEEDS" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "other half")} metin="THE OTHER HALF" x={90} y={130} boyut={112} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(0, "headlines")} metin="Headlines often skip it" x={96} y={205} boyut={36} bitis={K(1, "same trial") - 0.3} />
      <Not t={t} bas={K(1, "same trial")} metin="SAME TRIAL, MORE COMPARISONS" x={96} y={205} boyut={34} agirlik={800} renk={RENK.altin} />
    </>
  );
};

export default S18;
