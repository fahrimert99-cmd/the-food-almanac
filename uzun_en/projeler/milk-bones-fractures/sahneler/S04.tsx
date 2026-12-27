import React from "react";
import { Baslik, BaslikBlok, Etiket, Kamera, MARKA, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

// Kanal adı, ardından yaşlı kemiğin içi
const S04: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  return (
    <>
      <Kamera gorsel="tam/04" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 50, 1800])}>
        <Etiket t={t} bas={K(1, "older bone")} capa={[760, 560]} konum={[370, 500]} metin="OLDER BONE" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "milk")} capa={[1300, 720]} konum={[1660, 640]} metin="MILK" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "The Food")} bitis={c[1].bas - 0.1} metin={MARKA.filigran} x={70} y={190} boyut={80} renk={RENK.koyuYesil} />
      <BaslikBlok t={t} bas={K(1, "inside")} satirlar={["INSIDE AN", "OLDER BONE"]} x={70} y={160} boyut={100} />
      <Baslik t={t} bas={K(1, "explains")} metin="IT EXPLAINS A LOT" x={76} y={372} boyut={32} renk={RENK.altin} font="inter" aralik={3} />
    </>
  );
};

export default S04;
