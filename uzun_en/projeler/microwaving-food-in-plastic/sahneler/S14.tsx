import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

// Terazi solda, güvenlik payı sağda
const S14: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/14" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 20, 1820])}>
        <Etiket t={t} bas={K(0, "allowed amount")} capa={[300, 590]} konum={[260, 140]} metin="ALLOWED AMOUNT" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(0, "harmed")} capa={[905, 400]} konum={[1000, 140]} metin="HARMED LAB ANIMALS" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "far lower")} satirlar={m.satirlar} x={1520} y={320} boyut={104} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "100")} vurgu={m.vurgu!} not={m.not} x={1520} y={430} genislik={640} boyut={132} />
      <Not t={t} bas={K(1, "adjusted")} metin="Adjusted for body weight" x={1520} y={700} boyut={36} agirlik={800} hiza="orta" genislik={640} />
      <Not t={t} bas={K(1, "Harvard")} metin="as described by Harvard Health" x={1520} y={770} boyut={28} renk={RENK.gri} hiza="orta" genislik={640} />
    </>
  );
};

export default S14;
