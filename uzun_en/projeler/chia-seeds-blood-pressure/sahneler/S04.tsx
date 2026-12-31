// Kanal tanıtımı ve "içinde ne var" sorusu
import React from "react";
import { Baslik, Etiket, Kamera, MARKA, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

export const ayar = { filigran: false };

const S04: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/04" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1840])}>
        <Etiket t={t} bas={K(1, "Let's start")} capa={[560, 480]} konum={[200, 250]} metin="CHIA PLANT" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "tiny seeds")} capa={[960, 880]} konum={[1700, 850]} metin="CHIA SEEDS" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "The Food")} metin={MARKA.filigran} x={1450} y={115} boyut={66} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "what is inside")} metin="WHAT'S INSIDE?" x={1450} y={205} boyut={86} hiza="orta" renk={RENK.lacivert} />
    </>
  );
};

export default S04;
