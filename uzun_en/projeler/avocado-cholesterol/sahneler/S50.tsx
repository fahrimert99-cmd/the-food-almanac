// Sahne 50 — 1. alışkanlık: tereyağı yerine ezilmiş avokado.
import React from "react";
import { Baslik, Etiket, Kamera, Not, Panel, RENK, SP, kameraYolu, kelimeZamani, VurguRozet } from "../kutuphane";

const S50: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/50" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1800])}>
        <Etiket t={t} bas={K(1, "mashed avocado")} capa={[560, 610]} konum={[1120, 640]} metin="MASHED AVOCADO" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "whole grain toast")} capa={[900, 720]} konum={[1210, 830]} metin="WHOLE GRAIN TOAST" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "butter")} capa={[760, 245]} konum={[1180, 470]} metin="BUTTER" renk={RENK.mercan} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "One")} vurgu="1" x={1500} y={620} genislik={170} />
      <Baslik t={t} bas={K(1, "whole grain toast")} metin="ON TOAST," x={1860} y={180} boyut={96} hiza="sag" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "butter")} metin="NOT BUTTER" x={1860} y={288} boyut={96} hiza="sag" renk={RENK.koyuYesil} />
      <Not t={t} bas={K(2, "research points")} metin="The swap the research points toward" x={1860} y={900} hiza="sag" genislik={800} boyut={36} agirlik={800} />
    </>
  );
};

export default S50;
