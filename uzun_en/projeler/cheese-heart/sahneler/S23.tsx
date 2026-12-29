// Sahne 23 — bir grup bütün çedar; diğeri aynı bileşenler ayrı ayrı.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S23: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tBenzer = K(1, "similar");
  return (
    <>
      <Kamera gorsel="tam/23" pencere={kameraYolu(t, s.sure, [50, 30, 1820], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "cheddar")} capa={[540, 450]} konum={[330, 270]} metin="FULL FAT CHEDDAR" renk={RENK.altin} boyut={32} />
        <Etiket t={t} bas={K(1, "butter")} capa={[1220, 570]} konum={[1020, 380]} metin="BUTTER" renk={RENK.mercan} boyut={32} />
        <Etiket t={t} bas={K(1, "milk protein")} capa={[1370, 420]} konum={[1420, 270]} metin="MILK PROTEIN" renk={RENK.mercan} boyut={32} />
        <Etiket t={t} bas={K(1, "calcium")} capa={[1570, 660]} konum={[1680, 440]} metin="CALCIUM" renk={RENK.mercan} boyut={32} />
      </Kamera>
      <Baslik t={t} bas={K(0, "One group")} bitis={tBenzer - 0.4} metin="ONE GROUP" x={460} y={140} boyut={84} renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={K(1, "Another")} bitis={tBenzer - 0.4} metin="ANOTHER" x={1420} y={140} boyut={84} renk={RENK.mercan} hiza="orta" />
      <Baslik t={t} bas={tBenzer} metin="SIMILAR INGREDIENTS," x={960} y={100} boyut={76} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(1, "taken apart")} metin="TAKEN APART" x={960} y={188} boyut={76} renk={RENK.mercan} hiza="orta" />
    </>
  );
};

export default S23;
