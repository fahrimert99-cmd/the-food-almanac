// Sahne 11 — 67 denemelik derleme: gram başına ≈ 2 mg/dL.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S11: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tGram = K(1, "each daily gram"), tSon = K(2, "Helpful");
  const m = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/11" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])}>
        <Etiket t={t} bas={K(1, "soluble fiber")} capa={[300, 660]} konum={[720, 890]} metin="SOLUBLE FIBER" renk={RENK.koyuYesil} />
      </Kamera>
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <Baslik t={t} bas={K(0, "How big")} bitis={K(1, "review") - 0.1} metin="HOW BIG?" x={1500} y={460} boyut={128} hiza="orta" renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(1, "67")} bitis={tGram - 0.15} vurgu="67" not="controlled trials" x={1500} y={340} boyut={180} genislik={460} />
      <Baslik t={t} bas={tGram} metin={m.satirlar[0]} x={1500} y={260} boyut={110} hiza="orta" renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(1, "2")} vurgu={m.vurgu!} not={m.not} x={1500} y={350} boyut={180} genislik={480} />
      <Baslik t={t} bas={tSon} metin="HELPFUL," x={1500} y={770} boyut={88} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(2, "but small")} metin="BUT SMALL" x={1500} y={875} boyut={88} hiza="orta" renk={RENK.mercan} />
    </>
  );
};

export default S11;
