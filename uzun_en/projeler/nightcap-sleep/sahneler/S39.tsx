// Reçetesiz uyku ürünleri ve bitki çayları: görseldeki nesnelere etiketler.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S39: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tDip = K(1, "Diphenhydramine"), tHerb = K(2, "herbal");
  return (
    <>
      <Kamera gorsel="tam/39" pencere={kameraYolu(t, s.sure, [40, 20, 1840], [100, 50, 1720])}>
        <Etiket t={t} bas={K(0, "sleep aids")} capa={[790, 850]} konum={[360, 850]} bitis={tHerb - 0.2} metin="SLEEP AIDS" renk={RENK.mercan} />
        <Etiket t={t} bas={tDip} bitis={tHerb - 0.2} capa={[940, 760]} konum={[1420, 850]} metin="DIPHENHYDRAMINE" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "doxylamine")} bitis={tHerb - 0.2} capa={[960, 800]} konum={[1420, 930]} metin="DOXYLAMINE" renk={RENK.mercan} />
        <Etiket t={t} bas={K(2, "valerian")} capa={[520, 470]} konum={[260, 290]} metin="VALERIAN" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "chamomile")} capa={[680, 420]} konum={[560, 210]} metin="CHAMOMILE" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "alcohol")} capa={[1280, 620]} konum={[1640, 420]} metin="WITH ALCOHOL" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "Store-bought")} bitis={K(1, "add") - 0.2} metin="STORE-BOUGHT TOO" x={1860} y={190} boyut={76} hiza="sag" renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(1, "drowsiness")} bitis={tHerb - 0.2} vurgu="+ DROWSINESS" x={1500} y={130} genislik={620} boyut={72} renk={RENK.mercan} />
      <VurguRozet t={t} bas={K(2, "sleepiness")} vurgu="MORE SLEEPY" not="possible with alcohol" x={1500} y={130} genislik={560} boyut={72} />
    </>
  );
};

export default S39;
