// Sahne 4: kanal tanıtımı ve peynirin karışık ünü.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, MARKA, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S04: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tGec = K(1, "Let's");
  return (
    <>
      <Kamera gorsel="tam/04" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 18, 1840])}>
        <Etiket t={t} bas={K(1, "cheese")} capa={[770, 430]} konum={[280, 280]} metin="CHEESE" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "The Food")} bitis={tGec} metin={MARKA.ad.toUpperCase()} x={960} y={100} boyut={82} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "mixed")} metin="A MIXED REPUTATION" x={960} y={100} boyut={82} hiza="orta" renk={RENK.lacivert} />
      <Ikon t={t} bas={K(1, "reputation")} ad="soru" x={1700} y={330} boyut={120} zemin={RENK.altin} />
    </>
  );
};

export const ayar = { filigran: false };

export default S04;
