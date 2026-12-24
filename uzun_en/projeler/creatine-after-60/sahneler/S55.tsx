// Sahne 55 — kemik, hafıza ve miktar
import React from "react";
import { Baslik, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S55: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tKemik = K(0, "bone"), tHafiza = K(0, "memory"), tDoz = K(1, "Three");
  return (
    <>
      <Kamera gorsel="tam/55" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 20, 1860])} />
      <VurguRozet t={t} bas={tKemik} vurgu="NO RISE" not="bone density, two-year trials" x={440} y={14} genislik={440} boyut={62} renk={RENK.mercan} />
      <VurguRozet t={t} bas={tHafiza} vurgu="EARLY" not="memory findings" x={900} y={14} genislik={360} boyut={62} />
      <VurguRozet t={t} bas={tDoz} vurgu="3–5 g" not="a day, the common amount" x={1500} y={110} genislik={460} boyut={130} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "plain")} metin="PLAIN MONOHYDRATE" x={1500} y={860} boyut={56} hiza="orta" renk={RENK.lacivert} />
    </>
  );
};

export default S55;
