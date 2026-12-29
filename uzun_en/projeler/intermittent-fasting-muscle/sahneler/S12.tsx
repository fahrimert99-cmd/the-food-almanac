// Sahne 12 — olağan beslenmeye göre kilo ve bel farkı.
import React from "react";
import { Baslik, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S12: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/12" pencere={kameraYolu(t, s.sure, [0, 20, 1900], [50, 60, 1760])}>
        <Etiket t={t} bas={K(1, "waists")} capa={[480, 500]} konum={[250, 130]} metin="WAIST" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "usual")} metin="VERSUS USUAL" x={1450} y={170} boyut={104} renk={RENK.koyuYesil} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "four pounds")} vurgu="–4 LB" not="fasting men, lighter" x={1450} y={260} genislik={500} boyut={130} />
      <Not t={t} bas={K(0, "most of that")} metin="Most of the difference: fat" x={1450} y={540} hiza="orta" genislik={800} boyut={40} agirlik={800} />
      <VurguRozet t={t} bas={K(1, "over an inch")} vurgu="1+ INCH" not="smaller waists" x={1450} y={660} genislik={500} boyut={96} renk={RENK.yesil} />
    </>
  );
};

export default S12;
