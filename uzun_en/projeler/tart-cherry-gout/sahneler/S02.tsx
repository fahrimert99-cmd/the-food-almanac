// Sahne 2 — taze meyve ile konsantre aynı şey değil.
import React from "react";
import { BaslikBlok, Etiket, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S02: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/02" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1800])}>
        <Etiket t={t} bas={K(0, "fresh fruit")} capa={[230, 790]} konum={[200, 190]} metin="FRESH FRUIT" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "concentrate")} capa={[560, 590]} konum={[930, 470]} metin="CONCENTRATE" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "fruit")} satirlar={s.meta.baslik!.satirlar} x={1500} y={230} boyut={100} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "no drop")} vurgu="NO DROP" not="in uric acid · concentrate trial" x={1500} y={520} renk={RENK.mercan} boyut={130} genislik={560} />
      <KaynakEtiketi t={t} bas={K(0, "trial")} metin="Stamp et al. · Rheumatology · 2020" />
    </>
  );
};

export default S02;
