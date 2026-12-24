// Sahne 4 — kanal tanıtımı, sonra meyvedeki tatlılık vücuda yolculuk eder.
import React from "react";
import { Baslik, Etiket, Kamera, MARKA, Parcaciklar, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S04: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gecis = K(1, "Let's") - 0.2;
  return (
    <>
      <Kamera gorsel="tam/04" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])}>
        <Etiket t={t} bas={K(1, "sweetness")} capa={[1020, 530]} konum={[260, 330]} metin="SWEETNESS" renk={RENK.altin} />
        <Parcaciklar t={t} bas={K(1, "sweetness")} kaynak={[960, 420]} hedef={[1660, 450]} adet={24} aralik={0.09} boyut={8}
          renk={RENK.altin} tohum="s4" />
      </Kamera>
      <Baslik t={t} bas={K(0, "The Food")} bitis={gecis} metin={MARKA.filigran} x={960} y={110} boyut={90} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "what happens")} metin="WHAT HAPPENS NEXT" x={960} y={110} boyut={80} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "your body")} metin="YOUR BODY" x={1660} y={300} boyut={82} hiza="orta" renk={RENK.mercan} />
    </>
  );
};

export const ayar = { filigran: false };

export default S04;
