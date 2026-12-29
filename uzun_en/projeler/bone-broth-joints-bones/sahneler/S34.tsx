// Sahne 34 — fincan başına yaklaşık 2 mikrogram; 2017 çalışması riski çok düşük buldu.
import React from "react";
import { Etiket, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S34: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tIki = c[1].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/34" pencere={kameraYolu(t, s.sure, [20, 20, 1860], [80, 50, 1760])}>
        <Etiket t={t} bas={K(0, "highest")} bitis={tIki} capa={[930, 560]} konum={[470, 330]} metin="HIGHEST SAMPLE" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "several broths")} capa={[565, 650]} konum={[300, 330]} metin="SEVERAL BROTHS" renk={RENK.altin} />
      </Kamera>
      <KaynakEtiketi t={t} metin="Hsu et al. · Food Nutr Res · 2017" bas={K(1, "2017")} />
      <VurguRozet t={t} bas={K(0, "two micrograms")} bitis={tIki} vurgu="≈ 2 µg" not="lead per cup, even the highest" x={880} y={170} genislik={450} />
      <VurguRozet t={t} bas={K(1, "minimal")} vurgu="MINIMAL" not="risk from lead and cadmium" x={870} y={140} genislik={460} renk={RENK.koyuYesil} />
    </>
  );
};

export default S34;
