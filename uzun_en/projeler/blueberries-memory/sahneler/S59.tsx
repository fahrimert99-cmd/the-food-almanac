// Sahne 59 — hafıza: meyve, daha büyük bir rutinin küçük parçası.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S59: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const sor = c[2].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/59" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [25, 12, 1860])}>
        <Etiket t={t} bas={K(0, "one small part")} capa={[1430, 430]} konum={[1660, 570]} metin="ONE SMALL PART" renk={RENK.altin} boyut={32} />
        <Etiket t={t} bas={K(1, "Keep moving")} capa={[470, 740]} konum={[220, 890]} metin="KEEP MOVING" renk={RENK.yesil} boyut={32} />
        <Etiket t={t} bas={K(1, "stay connected")} bitis={sor} capa={[1060, 260]} konum={[960, 90]} metin="STAY CONNECTED" renk={RENK.yesil} boyut={32} />
        <Etiket t={t} bas={K(1, "health checks")} capa={[1540, 700]} konum={[1660, 890]} metin="HEALTH CHECKS" renk={RENK.yesil} boyut={32} />
      </Kamera>
      <Baslik t={t} bas={K(2, "Ask your doctor")} metin="ASK YOUR DOCTOR: WHAT'S DUE?" x={960} y={84} boyut={76} renk={RENK.koyuYesil} hiza="orta" />
    </>
  );
};

export default S59;
