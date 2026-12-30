// Sahne 21 — birçok deneme bir araya: 2023 analizi, 12 randomize deneme.
import React from "react";
import { Baslik, Etiket, KaynakEtiketi, Kamera, SP, VurguRozet, RENK, kameraYolu, kelimeZamani } from "../kutuphane";

const S21: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta;
  return (
    <>
      <Kamera gorsel="tam/21" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 50, 1780])}>
        <Etiket t={t} bas={K(0, "many trials")} capa={[640, 520]} konum={[280, 260]} metin="MANY TRIALS" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "pool")} bitis={K(1, "12") - 0.2} metin="POOLED TOGETHER" x={960} y={112} boyut={80}
        renk={RENK.koyuYesil} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "12") - 0.05} vurgu="12" not="randomized trials" x={1620} y={270} genislik={340} boyut={150}
        renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(1, "blood fats")} vurgu="BLOOD FATS" not="what was measured" x={1620} y={560} genislik={380}
        boyut={56} renk={RENK.mercan} />
      {m.etiket && <KaynakEtiketi t={t} metin={m.etiket} />}
    </>
  );
};

export default S21;
