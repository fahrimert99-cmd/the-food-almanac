// Sahne 28 — 2025 Almanya denemesi: 155 yetişkin, 250 mg bisglisinat ya da plasebo, 4 hafta.
import React from "react";
import { Baslik, Etiket, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S28: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/28" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])}>
        <Etiket t={t} bas={K(0, "250")} capa={[310, 420]} konum={[260, 210]} renk={RENK.koyuYesil} metin="BISGLYCINATE · 250 MG" />
        <Etiket t={t} bas={K(0, "placebo")} capa={[560, 420]} konum={[900, 290]} renk={RENK.koyuYesil} metin="OR PLACEBO" />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={K(0, "2025")} metin="2025 · GERMANY" x={1540} y={200} boyut={54} renk={RENK.altin} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "155")} vurgu="155" not="adults with poor sleep" x={1540} y={300} genislik={480} boyut={150} renk={RENK.koyuYesil} />
      <Baslik renk={RENK.lacivert} t={t} bas={K(0, "four weeks")} metin="4 WEEKS" x={1540} y={720} boyut={150} hiza="orta" />
    </>
  );
};

export default S28;
