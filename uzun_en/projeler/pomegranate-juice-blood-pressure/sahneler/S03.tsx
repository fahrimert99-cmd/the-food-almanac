// Sahne 3 — videonun iki sorusu: ne kadar denendi, kim eczacıya danışmalı.
import React from "react";
import { AdimAkisi, Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S03: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/03" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [80, 60, 1760])}>
        <Etiket t={t} bas={K(0, "tested")} capa={[680, 650]} konum={[300, 610]} metin="THE AMOUNT" renk={RENK.mercan} boyut={34} />
        <Etiket t={t} bas={K(0, "pharmacist")} capa={[1140, 390]} konum={[1610, 390]} metin="PHARMACIST" renk={RENK.yesil} boyut={34} />
      </Kamera>
      <Baslik t={t} bas={K(0, "By the end")} metin="BY THE END" x={960} y={95} boyut={34} hiza="orta" font="inter" aralik={8} renk={RENK.altin} />
      <AdimAkisi t={t} x={960} y={190} boyut={34} adimlar={[
        { bas: K(0, "how much"), metin: "HOW MUCH WAS TESTED", renk: RENK.mercan },
        { bas: K(0, "who should"), metin: "WHO SHOULD ASK FIRST", renk: RENK.yesil },
      ]} />
    </>
  );
};

export default S03;
