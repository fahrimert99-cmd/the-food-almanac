// Sahne 4 — kanal tanıtımı; tezgâhta bekleyen paket.
import React from "react";
import { Baslik, Etiket, ANTON, Ikon, Kamera, MARKA, RENK, SP, kameraYolu, kelimeZamani, eout, ilerle } from "../kutuphane";

export const ayar = { filigran: false };

const S04: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tOgle = K(1, "ordinary afternoon");
  const a = eout(ilerle(t, tOgle, 0.5));
  return (
    <>
      <Kamera gorsel="tam/04" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 60, 1780])}>
        <Etiket t={t} bas={K(1, "frozen package")} capa={[640, 620]} konum={[400, 420]} metin="FROZEN PACKAGE" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(1, "meat or chicken")} capa={[830, 660]} konum={[900, 920]} metin="MEAT OR CHICKEN" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "kitchen counter")} capa={[230, 780]} konum={[260, 900]} metin="KITCHEN COUNTER" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "The Food")} bitis={c[1].bas + 0.2} metin={MARKA.filigran} x={960} y={110} boyut={92} hiza="orta" renk={RENK.koyuYesil} />
      <Ikon t={t} bas={tOgle} ad="saat" x={1500} y={170} boyut={84} zemin={RENK.altin} />
      <div style={{ position: "absolute", left: 1558, top: 146, opacity: a, fontFamily: ANTON, fontSize: 36, color: RENK.lacivert,
        whiteSpace: "nowrap" }}>AN ORDINARY AFTERNOON</div>
    </>
  );
};

export default S04;
