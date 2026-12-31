// Sahne 2 — büyük sayı zarar kanıtı değil; "microwave safe" sözü.
import React from "react";
import { Baslik, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S02: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const c2 = s.cumleler[1].bas;
  return (
    <>
      <Kamera gorsel="tam/02" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])} />
      <Baslik t={t} bas={K(0, "big number")} bitis={c2 - 0.15} metin="BIG NUMBER" x={1850} y={150} boyut={94} hiza="sag" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "proof of harm")} bitis={c2 - 0.15} metin="NOT PROOF OF HARM" x={1850} y={260} boyut={70} hiza="sag" renk={RENK.mercan} />
      <Baslik t={t} bas={K(1, "microwave safe")} metin="“MICROWAVE SAFE”" x={1870} y={170} boyut={72} hiza="sag" renk={RENK.koyuYesil} />
      <Ikon t={t} bas={K(1, "not mean")} ad="soru" x={1720} y={320} boyut={130} zemin={RENK.altin} />
    </>
  );
};

export default S02;
