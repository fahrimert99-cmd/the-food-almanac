// Sahne 13 — 2016 derlemesi: 15 çalışma, ~1.300 kişi; üstte neredeyse 3, altta 2'den fazla.
import React from "react";
import { Baslik, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S13: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tFazla = K(0, "somewhat more");
  return (
    <>
      <Kamera gorsel="tam/13" pencere={kameraYolu(t, s.sure, [80, 40, 1800], [40, 20, 1860])} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(0, "2016")} />}
      <VurguRozet t={t} bas={K(0, "15 trials")} bitis={tFazla - 0.1} vurgu="15" not="trials" x={1340} y={140} genislik={270} />
      <VurguRozet t={t} bas={K(0, "1,300")} bitis={tFazla - 0.1} vurgu="≈ 1,300" not="people" x={1680} y={140} genislik={360} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={tFazla} metin="SOMEWHAT MORE" x={1500} y={150} boyut={72} renk={RENK.lacivert} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "nearly")} vurgu="NEARLY 3" not="points · top number" x={1300} y={220} genislik={380} boyut={80} />
      <VurguRozet t={t} bas={K(0, "over 2")} vurgu="OVER 2" not="points · bottom number" x={1700} y={220} genislik={360} boyut={80} renk={RENK.koyuYesil} />
    </>
  );
};

export default S13;
