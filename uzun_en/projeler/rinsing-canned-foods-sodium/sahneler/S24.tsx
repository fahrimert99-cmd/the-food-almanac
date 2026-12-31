// Sahne 24 — düşük sodyum eşikleri: 140 mg ve 35 mg.
import React from "react";
import { BaslikBlok, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S24: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/24" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1800])} />
      <BaslikBlok t={t} bas={K(0, "Low sodium")} satirlar={b.satirlar} x={1520} y={200} boyut={110} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "140")} vurgu={b.vurgu!} not={b.not} x={1520} y={310} genislik={480} boyut={130} />
      <VurguRozet t={t} bas={K(2, "Very low")} vurgu="35 MG" not="very low sodium: 35 or less" x={1520} y={600} genislik={480} boyut={110}
        renk={RENK.koyuYesil} />
    </>
  );
};

export default S24;
