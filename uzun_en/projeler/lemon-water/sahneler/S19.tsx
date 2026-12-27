// Sahne 19: böbrek taşı bölümüne atıf, sonra sindirim
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S19: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tTas = K(0, "kidney stone"), tMiktar = K(0, "amount"), tSuyu = K(0, "lemon juice");
  const tSasir = K(0, "surprise"), tIlk = K(1, "But first"), tSindirim = K(1, "digestion");
  return (
    <>
      <Kamera gorsel="tam/19" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [80, 60, 1760])}>
        <Etiket t={t} bas={tSuyu} bitis={tIlk - 0.2} capa={[960, 620]} konum={[960, 130]} metin="LEMON JUICE" renk={RENK.altin} boyut={32} />
      </Kamera>
      <Baslik t={t} bas={tTas} bitis={tIlk - 0.2} metin="KIDNEY" x={330} y={300} boyut={112} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={tTas + 0.18} bitis={tIlk - 0.2} metin="STONES" x={330} y={430} boyut={112} renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={tMiktar} bitis={tIlk - 0.2} metin="COMING UP" x={330} y={545} boyut={38} renk={RENK.altin} hiza="orta" font="inter" aralik={5} />
      <Ikon t={t} bas={tSasir} bitis={tIlk - 0.2} ad="soru" x={1590} y={530} boyut={130} zemin={RENK.altin} />
      <Baslik t={t} bas={tIlk} metin="FIRST:" x={330} y={340} boyut={80} renk={RENK.altin} hiza="orta" />
      <Baslik t={t} bas={tSindirim} metin="DIGESTION" x={330} y={460} boyut={112} renk={RENK.koyuYesil} hiza="orta" />
    </>
  );
};

export default S19;
