// Sahne 3 — videonun vaadi: iyi pişirme ve ne kadar güvenmeli.
import React from "react";
import { AdimAkisi, Etiket, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S03: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/03" pencere={kameraYolu(t, s.sure, [90, 50, 1740], [150, 90, 1620])}>
        <Etiket t={t} bas={K(0, "tomatoes")} capa={[470, 650]} konum={[300, 390]} metin="TOMATOES" renk={RENK.mercan} boyut={32} />
      </Kamera>
      <AdimAkisi t={t} x={960} y={150} boyut={42} numarali={false} adimlar={[
        { bas: K(0, "cook"), metin: "HOW TO COOK THEM", renk: RENK.yesil },
        { bas: K(0, "how much"), metin: "HOW MUCH TO TRUST THEM", renk: RENK.altin },
      ]} />
      <Ikon t={t} bas={K(0, "trust")} ad="soru" x={1640} y={270} boyut={100} zemin={RENK.altin} />
    </>
  );
};

export default S03;
