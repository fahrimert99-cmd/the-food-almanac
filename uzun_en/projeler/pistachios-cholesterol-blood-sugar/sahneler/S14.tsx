// Sahne 14 — üç diyet, her biri dört hafta.
import React from "react";
import { Etiket, Hap, Kamera, KaynakEtiketi, RENK, SP, Baslik, kameraYolu, kelimeZamani } from "../kutuphane";

const S14: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/14" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 34, 1800])}>
        <Etiket t={t} bas={K(0, "lower fat")} capa={[380, 560]} konum={[280, 900]} metin="NO PISTACHIOS" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "smaller")} capa={[960, 560]} konum={[960, 900]} metin="SMALLER PORTION" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "larger")} capa={[1430, 500]} konum={[1640, 900]} metin="LARGER PORTION" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "three diets")} metin="3 DIETS" x={960} y={140} boyut={104} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "four weeks")} metin="4 WEEKS EACH" x={1860} y={170} boyut={52} hiza="sag" renk={RENK.koyuYesil} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};
export default S14;
