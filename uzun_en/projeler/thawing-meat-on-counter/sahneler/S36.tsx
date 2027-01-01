// Sahne 36 — Yöntem 2: soğuk su (solda kâse, sağda başlık ve 30 dk rozeti).
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S36: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/36" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 14, 1840])}>
        <Etiket t={t} bas={K(1, "leakproof bag")} capa={[810, 460]} konum={[1230, 450]} metin="LEAKPROOF BAG" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "cold tap water")} capa={[548, 300]} konum={[960, 220]} metin="COLD TAP WATER" renk={RENK.koyuYesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "cold water") - 0.2} satirlar={b.satirlar} x={1840} y={220} boyut={120} hiza="sag" />
      <Ikon t={t} bas={K(1, "change the water")} ad="saat" x={1500} y={560} boyut={120} zemin={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(1, "every 30")} vurgu={b.vurgu!} not={b.not} x={1500} y={650} genislik={500} boyut={140} />
    </>
  );
};

export default S36;
