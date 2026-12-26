// Sahne 8 — üç elma: polifenoller ve "küçük bir paket".
import React from "react";
import { Baslik, Etiket, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S08: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tHeart = K(1, "heart"), tDamar = K(1, "blood vessels"), tMore = K(2, "more than"), tPaket = K(3, "small package");
  return (
    <>
      <Kamera gorsel="tam/08" pencere={kameraYolu(t, s.sure, [40, 16, 1840], [0, 0, 1920])}>
        <Etiket t={t} bas={K(1, "plant compounds")} bitis={tHeart - 0.2} capa={[1110, 430]} konum={[1500, 190]} metin="PLANT COMPOUNDS" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={tHeart} bitis={tMore - 0.2} capa={[1070, 400]} konum={[1340, 190]} metin="HEART" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={tDamar} bitis={tMore - 0.2} capa={[1480, 420]} konum={[1650, 190]} metin="BLOOD VESSELS" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={tPaket} capa={[360, 600]} konum={[220, 170]} metin="FIBER" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(3, "several")} capa={[800, 500]} konum={[660, 170]} metin="POLYPHENOLS" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(3, "things")} capa={[1100, 500]} konum={[1390, 170]} metin="SUGARS" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(3, "at once")} capa={[1520, 560]} konum={[1710, 170]} metin="WATER" renk={RENK.koyuYesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "polyphenols")} bitis={tMore - 0.2} metin="POLYPHENOLS" x={70} y={150} boyut={92} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "studying")} bitis={tMore - 0.2} metin="BEING STUDIED" x={76} y={240} boyut={32} renk={RENK.gri} font="inter" agirlik={800} />
      <Baslik t={t} bas={tMore} bitis={tPaket - 0.2} metin="MORE THAN" x={70} y={150} boyut={92} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(2, "sweetness")} bitis={tPaket - 0.2} metin="SWEETNESS + WATER" x={1860} y={170} boyut={60} hiza="sag" renk={RENK.koyuYesil} />
    </>
  );
};

export default S08;
