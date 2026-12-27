import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, Baslik } from "../kutuphane";

// Sahne 22 — küçük dozlu kapsül denemesi: 122 kişi, altı ay.
const S22: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tK = K(1, "small capsules");
  return (
    <>
      <Kamera gorsel="tam/22" pencere={kameraYolu(t, s.sure, [40, 40, 1840], [70, 70, 1740])}>
        <Etiket t={t} bas={K(1, "capsules")} capa={[520, 780]} konum={[1140, 880]} metin="BLUEBERRY CAPSULES" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "Not every")} bitis={tK - 0.3} metin="NOT ALL ENCOURAGING" x={1840} y={260} boyut={80} renk={RENK.mercan} hiza="sag" />
      <BaslikBlok t={t} bas={tK} satirlar={b.satirlar} x={1840} y={220} boyut={120} hiza="sag" />
      {b.not && <Not t={t} bas={tK + 0.4} metin={b.not} x={1840} y={305} hiza="sag" boyut={32} />}
      <VurguRozet t={t} bas={K(1, "six-month")} vurgu="6" not="months" x={1350} y={450} genislik={280} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(1, "122")} vurgu="122" not="older adults" x={1680} y={450} genislik={300} />
      <Not t={t} bas={K(1, "powder or extract")} metin="powder or extract" x={1515} y={700} hiza="orta" boyut={40} agirlik={800} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S22;
