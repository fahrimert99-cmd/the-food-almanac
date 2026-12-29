// Sahne 24 — karışık sonuçlar; kas korumak için daha güçlü kanıtı olan bir alışkanlık.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S24: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/24" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 0, 1820])}>
        <Etiket t={t} bas={K(0, "eating window")} capa={[520, 430]} konum={[250, 220]} metin="EATING WINDOW" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "muscle")} capa={[1370, 580]} konum={[1590, 390]} metin="KEEPING MUSCLE" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "mixed")} satirlar={["MIXED RESULTS"]} x={960} y={96} boyut={88} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "one habit")} vurgu="ONE HABIT" not="with much firmer support" x={1620} y={720} genislik={460}
        renk={RENK.yesil} boyut={80} />
    </>
  );
};

export default S24;
