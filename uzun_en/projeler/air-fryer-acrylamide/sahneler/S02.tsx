// Sahne 2 — sorun: akrilamid, laboratuvar sonuçları uyuşmuyor.
import React from "react";
import { Baslik, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S02: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/02" pencere={kameraYolu(t, s.sure, [60, 34, 1800], [0, 0, 1920])} />
      <Baslik t={t} bas={K(0, "acrylamide")} metin="ACRYLAMIDE" x={60} y={240} boyut={104} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(0, "compound") + 0.2} metin="a compound" x={66} y={320} boyut={38} />
      <Baslik t={t} bas={K(0, "laboratory")} metin="LAB RESULTS" x={1860} y={210} boyut={84} hiza="sag" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "don't all agree")} metin="DON'T ALL AGREE" x={1860} y={310} boyut={66} hiza="sag" renk={RENK.mercan} />
    </>
  );
};

export default S02;
