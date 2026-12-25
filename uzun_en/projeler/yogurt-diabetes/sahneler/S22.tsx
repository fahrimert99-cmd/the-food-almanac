// Sahne 22 — düzeltme her şeyi kapsamaz; anketler hafızaya dayanır.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S22: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/22" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 40, 1760])}>
        <Etiket t={t} bas={K(0, "these things")} capa={[520, 540]} konum={[340, 270]} metin="OTHER HABITS" renk={RENK.altin} boyut={32} />
        <Etiket t={t} bas={K(1, "Diet questionnaires")} capa={[1380, 700]} konum={[1560, 870]} metin="DIET QUESTIONNAIRES" renk={RENK.lacivert} />
      </Kamera>
      <Baslik t={t} bas={K(0, "adjust their")} bitis={K(0, "can't adjust") - 0.1} metin="ADJUSTED…" x={690} y={170} boyut={88} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(0, "can't adjust")} metin="BUT NOT FOR EVERYTHING" x={690} y={170} boyut={76} renk={RENK.koyuYesil} hiza="orta" />
      <Ikon t={t} bas={K(1, "memory")} ad="soru" x={1690} y={200} zemin={RENK.mercan} />
      <Baslik t={t} bas={K(1, "memory")} metin="MEMORY" x={1690} y={300} boyut={60} renk={RENK.mercan} hiza="orta" />
    </>
  );
};

export default S22;
