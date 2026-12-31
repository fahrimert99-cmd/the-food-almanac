// Sahne 16 — ek mineraller gerçekti ama miktar çok küçük.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S16: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/16" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1800])}>
        <Etiket t={t} bas={K(0, "extra minerals")} bitis={K(1, "5 gram") - 0.2} capa={[730, 645]} konum={[1040, 760]} metin="EXTRA MINERALS" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "5 gram")} capa={[420, 420]} konum={[360, 160]} metin="5 G SPOONFUL" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "real")} metin="TINY AMOUNTS" x={1470} y={270} boyut={100} hiza="orta" renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(1, "13 milligrams") } vurgu="13 mg" not="CALCIUM" x={1270} y={420} genislik={330} />
      <VurguRozet t={t} bas={K(1, "13 milligrams of magnesium")} vurgu="13 mg" not="MAGNESIUM" x={1650} y={420} genislik={330} />
      <Baslik t={t} bas={K(1, "pink salt")} metin="per 5 grams of pink salt" x={1470} y={670} boyut={34} hiza="orta" font="inter" agirlik={700} renk={RENK.lacivert} />
    </>
  );
};

export default S16;
