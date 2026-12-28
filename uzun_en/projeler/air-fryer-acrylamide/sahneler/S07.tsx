// Sahne 7 — derin yağda kızartma ile air fryer karşılaştırması.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S07: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const son = c[2].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/07" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1810])}>
        <Etiket t={t} bas={K(0, "deep fryer")} capa={[330, 760]} konum={[860, 830]} metin="DEEP FRYER" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "surrounded")} bitis={son} capa={[380, 570]} konum={[800, 230]} metin="SURROUNDED BY OIL" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "goes into")} bitis={son} capa={[540, 500]} konum={[870, 370]} metin="SOME GOES IN" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "air fryer")} capa={[1500, 260]} konum={[1650, 150]} metin="AIR FRYER" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "spoonful")} bitis={son} capa={[1500, 862]} konum={[1100, 870]} metin="A SPOONFUL" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "none at all")} bitis={son} capa={[1190, 600]} konum={[1010, 420]} metin="OR NONE" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(2, "crisp surface")} metin="CRISP SURFACE," x={1010} y={125} boyut={80} hiza="sag" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(2, "without")} metin="NO OIL BATH" x={1036} y={125} boyut={80} renk={RENK.mercan} />
    </>
  );
};

export default S07;
