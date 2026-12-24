// Sahne 15 — daha eski analiz: 357 yaşlı yetişkin, ortalama ~3 ay antrenman.
import React from "react";
import { Baslik, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S15: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta;
  return (
    <>
      <Kamera gorsel="tam/15" pencere={kameraYolu(t, s.sure, [60, 34, 1800], [0, 0, 1920])} />
      <Baslik t={t} bas={K(0, "earlier")} metin="AN EARLIER ANALYSIS" x={960} y={180} boyut={96} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={K(0, "Michaela")} metin="Michaela Devries & Stuart Phillips" x={960} y={248} hiza="orta" genislik={900} boyut={36} />
      <VurguRozet t={t} bas={K(0, "357")} vurgu="357" not="older adults" x={215} y={590} genislik={330} boyut={120} />
      <VurguRozet t={t} bas={K(1, "three")} vurgu="≈ 3" not="months of training, on average" x={1700} y={590} genislik={340} boyut={120}
        renk={RENK.koyuYesil} />
      {m.etiket && <KaynakEtiketi t={t} metin={m.etiket} />}
    </>
  );
};

export default S15;
