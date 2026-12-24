// Sahne 9 — kâğıt üzerinde kalp dostu; peki gerçek insanlarda?
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S09: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tKagit = K(0, "on paper"), tPb = K(0, "peanut butter"), tDost = K(0, "friend"), tKalp = K(0, "heart");
  const tSoru = K(1, "question"), tGercek = K(1, "real people"), tIyi = K(1, "do better");
  const bitis = tSoru - 0.1;
  return (
    <>
      <Kamera gorsel="tam/09" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 10, 1880])}>
        <Etiket t={t} bas={tPb} capa={[900, 520]} konum={[420, 340]} metin="PEANUT BUTTER" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={tKagit} bitis={bitis} metin="ON PAPER" x={960} y={55} boyut={40} renk={RENK.altin} hiza="orta" aralik={6} />
      <Baslik t={t} bas={tDost} bitis={bitis} metin="A HEART FRIEND?" x={960} y={135} boyut={86} renk={RENK.koyuYesil} hiza="orta" />
      <Ikon t={t} bas={tKalp} bitis={bitis} ad="onay" x={1490} y={135} />
      <Baslik t={t} bas={tGercek} metin="REAL PEOPLE:" x={960} y={55} boyut={48} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={tIyi} metin="DO THEY DO BETTER?" x={960} y={135} boyut={86} renk={RENK.mercan} hiza="orta" />
      <Ikon t={t} bas={tIyi + 0.2} ad="soru" x={1600} y={135} zemin={RENK.mercan} />
    </>
  );
};

export default S09;
