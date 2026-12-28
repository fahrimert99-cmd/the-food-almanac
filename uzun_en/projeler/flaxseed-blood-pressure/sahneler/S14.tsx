// Sahne 14 — 2023 analizi: 33 çalışma, 2.400+ kişi; üst sayı yaklaşık 3 puan.
import React from "react";
import { Baslik, KaynakEtiketi, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S14: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/14" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1840])} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(0, "2023")} />}
      <Baslik t={t} bas={K(0, "larger analysis")} metin="A LARGER ANALYSIS" x={1520} y={170} boyut={72} renk={RENK.lacivert} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "33")} vurgu="33" not="trials" x={1320} y={240} genislik={290} />
      <VurguRozet t={t} bas={K(0, "2,400")} vurgu="2,400+" not="people" x={1680} y={240} genislik={370} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(1, "top number")} metin="TOP NUMBER, ON AVERAGE" x={1520} y={540} boyut={32} agirlik={800} renk={RENK.altin} hiza="orta" genislik={700} />
      <Baslik t={t} bas={K(1, "about 3")} metin="ABOUT 3 POINTS" x={1520} y={660} boyut={104} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={K(1, "bottom number")} metin="Bottom number: a little less" x={1520} y={760} boyut={38} hiza="orta" genislik={700} />
    </>
  );
};

export default S14;
