// Sahne 50 — güvenlik notu: iyice ısıt.
import React from "react";
import { BaslikBlok, Baslik, Ikon, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S50: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tZehir = K(1, "Food poisoning"), tIsit = K(1, "never");
  return (
    <>
      <Kamera gorsel="tam/50" pencere={kameraYolu(t, s.sure, [0, 0, 1900], [20, 15, 1790])} />
      <Ikon t={t} bas={K(0, "safety")} ad="uyari" x={1430} y={190} boyut={120} zemin={RENK.altin} />
      <Baslik t={t} bas={K(0, "safety")} metin="ONE SAFETY NOTE" x={1430} y={320} boyut={76} hiza="orta" renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(0, "after")} bitis={tZehir - 0.2} vurgu="65+" not="especially after 65" x={1430} y={430} genislik={440} boyut={150} />
      <Baslik t={t} bas={tZehir} bitis={tIsit - 0.2} metin="FOOD POISONING" x={1430} y={520} boyut={96} hiza="orta" renk={RENK.mercan} />
      <Not t={t} bas={K(1, "serious")} bitis={tIsit - 0.2} metin="can be serious" x={1430} y={595} boyut={44} hiza="orta" genislik={700} />
      <BaslikBlok t={t} bas={tIsit} satirlar={["HEAT IT", "THOROUGHLY"]} x={1430} y={520} boyut={130} hiza="orta" />
      <Not t={t} bas={K(1, "cut heating short")} metin="Never cut heating short" x={1430} y={770} boyut={40} hiza="orta" genislik={700} agirlik={800} />
    </>
  );
};

export default S50;
