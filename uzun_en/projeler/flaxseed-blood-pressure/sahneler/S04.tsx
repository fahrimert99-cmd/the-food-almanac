// Sahne 4 — kanal tanıtımı ve küçük tohum.
import React from "react";
import { Baslik, BaslikBlok, Etiket, Kamera, MARKA, RENK, SP, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S04: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tInside = K(1, "what's inside");
  const tSmall = K(1, "small");
  return (
    <>
      <Kamera gorsel="tam/04" pencere={kameraYolu(t, s.sure, [0, 30, 1900], [30, 70, 1780])}>
        <div style={{ position: "absolute", left: 1000, top: 0, width: 180, height: 1080,
          background: `linear-gradient(to right, ${kagit(0)} 0%, ${kagit(1)} 68%, ${kagit(0)} 100%)` }} />
        <Etiket t={t} bas={tSmall} capa={[560, 300]} konum={[890, 160]} metin="FLAXSEED" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "The Food Almanac")} bitis={tInside - 0.2} metin={MARKA.ad.toUpperCase()} x={1520} y={480} boyut={76} hiza="orta" renk={RENK.koyuYesil} />
      <BaslikBlok t={t} bas={tSmall} satirlar={["ONE SMALL", "SEED"]} x={1520} y={440} boyut={132} hiza="orta" />
      <Baslik t={t} bas={tInside} metin="WHAT'S INSIDE?" x={1520} y={730} boyut={40} hiza="orta" renk={RENK.altin} font="inter" aralik={5} />
    </>
  );
};

export default S04;
