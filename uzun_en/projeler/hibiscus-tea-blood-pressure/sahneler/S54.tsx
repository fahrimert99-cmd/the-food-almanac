// Sahne 54 — Tufts denemesinin sonucu.
import React from "react";
import { AdimAkisi, Baslik, KaynakEtiketi, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S54: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/54" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 50, 1820])} />
      <KaynakEtiketi t={t} metin="Tufts trial · McKay et al · J Nutr · 2010" bas={K(0, "Tufts")} />
      <Baslik t={t} bas={K(0, "three cups")} metin="3 CUPS A DAY · 6 WEEKS" x={960} y={130} boyut={66} renk={RENK.lacivert} hiza="orta" />
      <Not t={t} bas={K(0, "top number")} metin="TOP NUMBER, ABOUT" x={960} y={170} boyut={26} hiza="orta" agirlik={800} />
      <VurguRozet t={t} bas={K(0, "7")} vurgu="–7" not="HIBISCUS TEA" x={730} y={212} genislik={360} boyut={72} renk={RENK.mercan} />
      <VurguRozet t={t} bas={K(0, "1 with")} vurgu="–1" not="PLACEBO" x={1190} y={212} genislik={360} boyut={72} renk={RENK.gri} />
      <AdimAkisi t={t} x={960} y={915} boyut={32} numarali={false} adimlar={[
        { bas: K(1, "bottom number"), metin: "BOTTOM NUMBER: NO CLEAR CHANGE", renk: RENK.yesil },
      ]} />
    </>
  );
};

export default S54;
