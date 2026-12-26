// Sahne 4 — kanal tanıtımı ve soru: gut nedir, neden kiraz?
import React from "react";
import { Baslik, Etiket, Kamera, MARKA, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S04: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tGut = K(1, "what gout"), tNeden = K(1, "why anyone");
  return (
    <>
      <Kamera gorsel="tam/04" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 0, 1780])}>
        <Etiket t={t} bas={K(1, "cherries")} capa={[950, 370]} konum={[1700, 260]} metin="CHERRIES" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "The Food")} bitis={tGut - 0.25} metin={MARKA.filigran} x={960} y={110} boyut={90} renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={tGut} bitis={tNeden - 0.2} metin="WHAT IS GOUT?" x={960} y={110} boyut={100} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={tNeden} metin="WHY CHERRIES?" x={960} y={110} boyut={100} renk={RENK.koyuYesil} hiza="orta" />
    </>
  );
};

export const ayar = { filigran: false };

export default S04;
