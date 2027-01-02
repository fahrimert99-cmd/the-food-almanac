// Sahne 3 — videonun iki sorusu: kaç tane, neyin yerine.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S03: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/03" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 6, 1860])}>
        <Etiket t={t} bas={K(0, "how many")} capa={[470, 590]} konum={[240, 420]} metin="ALMONDS" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "how many")} metin="HOW MANY?" x={560} y={132} boyut={100} renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={K(0, "swap")} metin="SWAP FOR WHAT?" x={1390} y={132} boyut={100} renk={RENK.mercan} hiza="orta" />
      <Ikon t={t} bas={K(0, "swap") + 0.25} ad="soru" x={1740} y={420} zemin={RENK.mercan} boyut={104} />
    </>
  );
};

export default S03;
