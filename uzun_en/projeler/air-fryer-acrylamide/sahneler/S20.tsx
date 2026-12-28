// Sahne 20 — yöntemler arası karşılaştırma: FDA sıralaması (sayısız).
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, KaynakEtiketi, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S20: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const son = c[2].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/20" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 16, 1860])}>
        <Etiket t={t} bas={K(1, "air fryer")} bitis={son} capa={[280, 700]} konum={[370, 890]} metin="AIR FRYER" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(2, "frying forms")} capa={[960, 700]} konum={[960, 885]} metin="FRYING: MOST" renk={RENK.mercan} />
        <Etiket t={t} bas={K(2, "roasting")} capa={[1550, 500]} konum={[1560, 160]} metin="ROASTING: LESS" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "whole potato")} capa={[960, 270]} konum={[960, 100]} metin="BAKED WHOLE: LESS STILL" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "not special")} bitis={c[1].bas - 0.1} metin="NOT JUST AIR FRYERS" x={960} y={90} boyut={80} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "more or less")} bitis={son} metin="MORE OR LESS?" x={960} y={900} boyut={84} hiza="orta" renk={RENK.koyuYesil} />
      <Ikon t={t} bas={K(1, "more or less")} bitis={son} ad="soru" x={640} y={330} zemin={RENK.altin} />
      <KaynakEtiketi t={t} bas={K(2, "According")} metin="U.S. Food and Drug Administration" />
    </>
  );
};

export default S20;
