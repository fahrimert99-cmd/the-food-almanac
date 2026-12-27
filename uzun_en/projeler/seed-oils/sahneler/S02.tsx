import React from "react";
import { Baslik, Etiket, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

// Uymayan eski deneme
const S02: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/02" pencere={kameraYolu(t, s.sure, [20, 10, 1880], [80, 40, 1780])}>
        <Etiket t={t} bas={K(0, "big old trial")} capa={[520, 620]} konum={[230, 300]} metin="ONE OLD TRIAL" renk={RENK.lacivert} />
      </Kamera>
      <Baslik t={t} bas={K(0, "did not fit")} metin="DIDN'T FIT" x={1850} y={200} boyut={110} hiza="sag" renk={RENK.mercan} />
      <Ikon t={t} bas={K(0, "pattern")} ad="soru" x={1680} y={390} boyut={140} zemin={RENK.altin} />
    </>
  );
};

export default S02;
