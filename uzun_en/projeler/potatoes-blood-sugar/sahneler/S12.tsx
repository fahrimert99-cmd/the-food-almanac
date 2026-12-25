// Sahne 12 — 2025 analizi: kişi sayısı, anketler, süre, tanı sayısı.
import React from "react";
import { Baslik, Etiket, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S12: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/12" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])}>
        {/* görselin sağdaki keskin kenarı kâğıda yumuşatılır */}
        <div style={{ position: "absolute", left: 1060, top: 0, width: 860, height: 1080,
          background: `linear-gradient(to right, ${kagit(0)} 0px, ${kagit(1)} 165px, ${kagit(1)} 100%)` }} />
        <Etiket t={t} bas={K(1, "food questionnaires")} capa={[520, 560]} konum={[760, 850]} metin="FOOD QUESTIONNAIRES" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <VurguRozet t={t} bas={K(0, "205,000")} vurgu="≈205,000" not="nurses and other health professionals" x={1540} y={130}
        genislik={560} />
      <Baslik t={t} bas={K(1, "more than") - 0.05} metin={s.meta.baslik!.satirlar[0]} x={1540} y={500} boyut={140}
        renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={K(1, "30 years")} metin="of repeated questionnaires" x={1540} y={610} boyut={34} renk={RENK.lacivert}
        hiza="orta" font="inter" agirlik={700} />
      <VurguRozet t={t} bas={K(2, "22,000")} vurgu="≈22,000" not="developed type 2 diabetes" x={1540} y={690} genislik={560}
        renk={RENK.mercan} />
    </>
  );
};

export default S12;
