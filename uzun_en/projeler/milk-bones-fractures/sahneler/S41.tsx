// Sahne 41 — hap kullanıyorsan önce sor.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S41: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/41" pencere={kameraYolu(t, s.sure, [20, 12, 1880], [90, 50, 1740])}>
        <Etiket t={t} bas={K(0, "calcium pills")} bitis={K(1, "supplement") - 0.15} capa={[1232, 862]} konum={[1640, 850]} metin="CALCIUM PILLS" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "your food")} capa={[640, 560]} konum={[270, 520]} metin="YOUR FOOD" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "supplement")} capa={[1232, 862]} konum={[1640, 850]} metin="+ SUPPLEMENT" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "ask your doctor")} satirlar={["ASK FIRST"]} x={1840} y={220} boyut={110} hiza="sag" renkler={[RENK.koyuYesil]} />
      <BaslikBlok t={t} bas={K(0, "pharmacist")} satirlar={["DOCTOR OR", "PHARMACIST"]} x={1840} y={340} boyut={60} hiza="sag" />
      <Ikon t={t} bas={K(0, "ask your doctor")} ad="soru" x={1260} y={220} zemin={RENK.altin} />
    </>
  );
};

export default S41;
