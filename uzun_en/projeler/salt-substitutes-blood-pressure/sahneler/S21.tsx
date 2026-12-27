// Sahne 21 — bakım evleri sonucu: sağ boş alanda iki rozet.
import React from "react";
import { BaslikBlok, Etiket, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S21: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/21" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1820])}>
        <Etiket t={t} bas={K(0, "blood pressure")} capa={[390, 420]} konum={[260, 210]} metin="BLOOD PRESSURE" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(0, "substitute")} capa={[1050, 860]} konum={[1330, 920]} metin="SUBSTITUTE" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "top")} satirlar={b.satirlar} x={1540} y={200} boyut={100} hiza="orta" renkler={[RENK.koyuYesil]} />
      <VurguRozet t={t} bas={K(0, "7")} vurgu={b.vurgu!} not="mmHg, top number" x={1540} y={300} genislik={460} boyut={130} renk={RENK.yesil} />
      <VurguRozet t={t} bas={K(0, "40")} vurgu="≈ –40%" not="heart and circulation events" x={1540} y={570} genislik={460} boyut={110} />
    </>
  );
};

export default S21;
