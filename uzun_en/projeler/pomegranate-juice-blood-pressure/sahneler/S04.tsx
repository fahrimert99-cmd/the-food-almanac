// Sahne 4 — kanal tanıtımı ve iki tansiyon sayısı; yazılar sağ panelde.
import React from "react";
import { Baslik, BaslikBlok, Kamera, MARKA, Panel, RENK, SP, eout, ikiSatir, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S04: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tIki = c[1].bas - 0.1;
  return (
    <>
      <Kamera gorsel="tam/04" pencere={kameraYolu(t, s.sure, [170, 20, 1740], [200, 50, 1660])} />
      <Panel a={eout(ilerle(t, 0.1, 0.6))} genislik={830} />
      <BaslikBlok t={t} bas={K(0, "The Food") - 0.1} bitis={tIki} satirlar={ikiSatir(MARKA.ad.toUpperCase(), 10)} x={1540} y={420}
        boyut={124} hiza="orta" />
      <Baslik t={t} bas={K(1, "two")} metin="TWO NUMBERS" x={1540} y={380} boyut={104} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "blood pressure")} metin="BLOOD PRESSURE" x={1540} y={510} boyut={64} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "mean")} metin="WHAT DO THEY MEAN?" x={1540} y={630} boyut={46} hiza="orta" renk={RENK.altin} />
    </>
  );
};

export default S04;
