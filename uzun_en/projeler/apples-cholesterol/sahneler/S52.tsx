// Sahne 52 — bütün elma lifi korur; pektin tozu çalışmasındaki miktar iki elmadan çok daha fazla.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S52: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tFark = K(1, "don't treat");
  return (
    <>
      <Kamera gorsel="tam/52" pencere={kameraYolu(t, s.sure, [60, 34, 1800], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "Whole fruit")} capa={[720, 700]} konum={[380, 600]} metin="KEEPS THE FIBER" renk={RENK.yesil} boyut={32} />
        <Etiket t={t} bas={K(0, "clear juice")} capa={[760, 270]} konum={[420, 210]} metin="CLEAR JUICE LOSES IT" renk={RENK.mercan} boyut={32} />
        <Etiket t={t} bas={K(1, "pectin powder")} capa={[1330, 400]} konum={[1630, 300]} metin="PECTIN POWDER" renk={RENK.altin} boyut={32} />
      </Kamera>
      <VurguRozet t={t} bas={K(1, "much larger")} bitis={tFark - 0.1} vurgu="MUCH MORE" not="than two apples provide"
        x={1640} y={520} genislik={420} boyut={76} />
      <BaslikBlok t={t} bas={tFark} satirlar={["SUPPLEMENT", "IS NOT", "FRUIT"]} x={1860} y={560} boyut={88} hiza="sag"
        renkler={[RENK.lacivert, RENK.mercan, RENK.koyuYesil]} />
      <Not t={t} bas={K(1, "the same thing")} metin="not the same thing" x={1860} y={830} hiza="sag" boyut={36} agirlik={800} />
    </>
  );
};

export default S52;
