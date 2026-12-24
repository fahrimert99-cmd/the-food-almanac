// Sahne 11 — en büyük özet: 22 çalışma, 721 kişi; yaş, sıklık, süre.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Liste, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S11: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta;
  return (
    <>
      <Kamera gorsel="tam/11" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1800])}>
        <Etiket t={t} bas={K(0, "summary")} capa={[520, 400]} konum={[560, 180]} metin="RESEARCH SUMMARY" renk={RENK.altin} boyut={30} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "pooled")} satirlar={m.baslik?.satirlar ?? []} x={1860} y={175} boyut={110} hiza="sag" />
      <VurguRozet t={t} bas={K(0, "721")} vurgu={m.baslik?.vurgu ?? ""} not={m.baslik?.not} x={1560} y={400} genislik={520} boyut={130} />
      <Liste t={t} x={1280} y={662} aralik={90} boyut={36} genislik={600} isaret="nokta" ogeler={[
        { bas: K(1, "57"), metin: "Average ages 57–70" },
        { bas: K(1, "two or three"), metin: "2–3 days a week" },
        { bas: K(1, "seven"), metin: "7 to 52 weeks" },
      ]} />
      {m.etiket && <KaynakEtiketi t={t} metin={m.etiket} />}
    </>
  );
};

export default S11;
