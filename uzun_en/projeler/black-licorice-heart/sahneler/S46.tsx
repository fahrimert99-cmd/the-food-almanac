// Sahne 46: kimler kaçınmalı
import React from "react";
import { BaslikBlok, Etiket, KaynakEtiketi, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S46: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/46" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        <Etiket t={t} bas={K(0, "high blood pressure")} capa={[1040, 260]} konum={[1590, 200]} metin="HIGH BLOOD PRESSURE" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "heart disease")} capa={[1180, 340]} konum={[1620, 350]} metin="HEART DISEASE" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "kidney conditions")} capa={[1420, 640]} konum={[1660, 560]} metin="KIDNEY CONDITIONS" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(1, "very salty diet")} capa={[560, 500]} konum={[290, 560]} metin="VERY SALTY DIET" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <BaslikBlok t={t} bas={K(0, "avoiding licorice")} satirlar={["AVOID", "LICORICE IF"]} x={70} y={210} boyut={86} />
    </>
  );
};

export default S46;
