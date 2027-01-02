// Sahne 37 — bir bardak: ölçülü bir yiyecek
import React from "react";
import { Baslik, Etiket, Kamera, kameraYolu, kelimeZamani, RENK, SP, VurguRozet } from "../kutuphane";

const S37: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/37" pencere={kameraYolu(t, s.sure, [60, 30, 1840], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "pleasant")} capa={[470, 750]} konum={[250, 950 - 80]} metin="A MODEST FOOD" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "fluid")} capa={[1090, 330]} konum={[1150, 110 + 40]} metin="SOME FLUID" renk={RENK.lacivert} />
      </Kamera>
      <Baslik t={t} bas={K(0, "One cup")} metin={b.satirlar[0]} x={1560} y={210} boyut={130} renk={RENK.koyuYesil} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "46")} vurgu={b.vurgu!} not={b.not} x={1560} y={340} genislik={460} boyut={170} />
      <VurguRozet t={t} bas={K(1, "9 grams")} vurgu="9+ G" not="sugar" x={1560} y={640} genislik={460} boyut={120} renk={RENK.mercan} />
    </>
  );
};
export default S37;
