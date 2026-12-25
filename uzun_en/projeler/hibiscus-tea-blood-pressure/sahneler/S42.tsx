// Sahne 42: insanda gösterilmedi; doktora/eczacıya sor.
import React from "react";
import { BaslikBlok, Baslik, BolumKarti, Etiket, Hap, Ikon, Kamera, KaynakEtiketi, Liste, Not, Panel, Parcaciklar, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S42: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tSor = K(1, "ask your doctor");
  return (
    <>
      <Kamera gorsel="tam/42" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        <Etiket t={t} bas={K(1, "blood pressure medicine")} capa={[560, 690]} konum={[270, 480]} metin="MEDICINES" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(1, "hibiscus")} capa={[1320, 640]} konum={[1660, 470]} metin="HIBISCUS" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "Nobody")} bitis={c[1].bas - 0.1} metin="NOT SHOWN IN PEOPLE" x={960} y={220} boyut={100} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "diuretic")} bitis={tSor - 0.15} metin="ON BLOOD PRESSURE MEDICINE?" x={960} y={220} boyut={88} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={tSor} metin="ASK YOUR DOCTOR OR PHARMACIST" x={960} y={160} boyut={84} hiza="orta" renk={RENK.koyuYesil} />
      <Not t={t} bas={K(1, "before making")} metin="Before making hibiscus a daily habit" x={960} y={225} boyut={38} hiza="orta" genislik={1100} />
    </>
  );
};

export default S42;
