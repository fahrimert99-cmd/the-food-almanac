import React from "react";
import { Baslik, Etiket, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S20: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/20" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [90, 50, 1800])}>
        <Etiket t={t} bas={K(1, "walking")} capa={[880, 640]} konum={[600, 760]} renk={RENK.koyuYesil} metin="SLOW WALKING" />
        <Etiket t={t} bas={K(1, "standing")} capa={[1100, 600]} konum={[620, 900]} renk={RENK.koyuYesil} metin="HARD TO STAND UP" />
      </Kamera>
      <Baslik t={t} bas={K(0, "sarcopenia")} metin="SARCOPENIA" x={100} y={260} boyut={130} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(0, "loss")} metin="Loss of muscle strength and mass" x={104} y={370} boyut={40} genislik={660} agirlik={800} />
      <Not t={t} bas={K(0, "beyond")} metin="beyond ordinary aging" x={104} y={500} boyut={40} genislik={660} />
    </>
  );
};
export default S20;
