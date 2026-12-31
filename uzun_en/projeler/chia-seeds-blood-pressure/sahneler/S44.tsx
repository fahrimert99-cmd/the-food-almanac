// Sahne 44 — sıvı ve porsiyon.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S44: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/44" pencere={kameraYolu(t, s.sure, [170, 0, 1750], [200, 14, 1700])}>
        <Etiket t={t} bas={K(0, "fluids")} capa={[700, 600]} konum={[300, 780]} metin="WATER" renk={RENK.lacivert} />
      </Kamera>
      <Baslik t={t} bas={K(0, "Drink fluids")} metin="DRINK FLUIDS" x={760} y={90} boyut={84} hiza="orta" renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(1, "two and a half")} vurgu="2½–3" not="tablespoons daily in the blood pressure trials"
        x={1660} y={200} genislik={430} boyut={110} />
      <div style={{ position: "absolute", left: 1660, top: 500, transform: "translateX(-50%)", opacity: eout(ilerle(t, K(1, "you do not need"), 0.5)) }}>
        <Hap metin="YOU CAN USE LESS" renk={RENK.yesil} />
      </div>
      <VurguRozet t={t} bas={K(2, "one tablespoon")} vurgu="≈ 5 g" not="fiber in one tablespoon" x={1660} y={620}
        genislik={430} boyut={110} renk={RENK.koyuYesil} />
    </>
  );
};

export default S44;
