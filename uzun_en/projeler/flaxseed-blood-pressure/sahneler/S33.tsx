// Sahne 33 — öğütülmüş al ya da kendin öğüt.
import React from "react";
import { BaslikBlok, Etiket, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S33: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const son = s.cumleler[1].bas - 0.1;
  return (
    <>
      <Kamera gorsel="tam/33" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1800])}>
        <Etiket t={t} bas={K(0, "milled")} bitis={son} capa={[700, 600]} konum={[1230, 500]} metin="BUY IT MILLED" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "whole seeds")} bitis={son} capa={[760, 700]} konum={[1290, 660]} metin="OR WHOLE SEEDS" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "coffee grinder")} bitis={son} capa={[500, 440]} konum={[1180, 370]} metin="SMALL COFFEE GRINDER" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "grind")} satirlar={s.meta.baslik!.satirlar} x={1340} y={220} boyut={118} hiza="orta" renkler={[RENK.koyuYesil]} />
      <VurguRozet t={t} bas={K(1, "six month")} vurgu="6 MONTHS" not="the big trial" x={1340} y={400} genislik={460} />
      <VurguRozet t={t} bas={K(1, "milled flaxseed")} vurgu="MILLED" not="flaxseed was used" x={1340} y={640} genislik={460} boyut={84} renk={RENK.yesil} />
    </>
  );
};

export default S33;
