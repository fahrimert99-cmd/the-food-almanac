// Sahne 54 — avokado tek parça; sebze, baklagil, yulaf, ceviz, hareket; LDL için doktor.
import React from "react";
import { Etiket, Kamera, Baslik, RENK, SP, kameraYolu, kelimeZamani, Not, kagit, eout, ilerle, Hap, pop } from "../kutuphane";

const S54: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const degis = K(2, "If your") - 0.15;
  const pk = eout(ilerle(t, degis, 0.5));
  return (
    <>
      <Kamera gorsel="tam/54" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 20, 1820])}>
        <Etiket t={t} bas={K(0, "Avocado")} bitis={K(1, "Vegetables") - 0.1} capa={[1110, 420]} konum={[1300, 190]} metin="ONE PIECE" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "Vegetables")} bitis={degis} capa={[700, 320]} konum={[330, 190]} metin="VEGETABLES" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "beans")} bitis={degis} capa={[810, 385]} konum={[280, 390]} metin="BEANS" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "oats")} bitis={degis} capa={[920, 345]} konum={[900, 140]} metin="OATS" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "nuts")} bitis={degis} capa={[1005, 485]} konum={[760, 690]} metin="NUTS" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "staying active")} bitis={degis} capa={[1575, 840]} konum={[1700, 620]} metin="STAY ACTIVE" renk={RENK.yesil} />
      </Kamera>
      {t >= K(1, "less saturated") && t < degis && (
        <Hap metin="LESS SATURATED FAT" renk={RENK.mercan} style={{ position: "absolute", left: 960, top: 870,
          transform: `translateX(-50%) scale(${pop(t, K(1, "less saturated"), 0.5)[0]})` }} />
      )}
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 360, opacity: pk,
        background: `linear-gradient(to bottom, ${kagit(0.98)} 0%, ${kagit(0.95)} 62%, ${kagit(0)} 100%)` }} />
      <Baslik t={t} bas={K(2, "LDL")} metin="LDL HIGH?" x={960} y={105} boyut={110} hiza="orta" renk={RENK.koyuYesil} />
      <Not t={t} bas={K(2, "review")} metin="Review your numbers and options with your doctor" x={960} y={180} hiza="orta" genislik={1300} boyut={40} agirlik={800} />
    </>
  );
};

export default S54;
