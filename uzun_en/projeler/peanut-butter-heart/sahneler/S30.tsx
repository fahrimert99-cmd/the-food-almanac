// Sahne 30 — tüm kuruyemişler: deneme sayısı, sonra ortalama LDL düşüşü.
import React from "react";
import { BaslikBlok, KaynakEtiketi, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S30: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tOrt = K(1, "On average");
  return (
    <>
      <Kamera gorsel="tam/30" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1820])} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <BaslikBlok t={t} bas={K(0, "all kinds")} satirlar={["ALL NUTS"]} x={1520} y={180} boyut={120} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "122")} bitis={tOrt - 0.2} vurgu="122" not="trials" x={1520} y={290} genislik={500} boyut={130}
        renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(0, "9,500")} bitis={tOrt - 0.2} vurgu="≈ 9,500" not="people" x={1520} y={550} genislik={500}
        boyut={110} />
      <VurguRozet t={t} bas={K(1, "4 milligrams")} vurgu="–4" not="mg/dL of LDL, on average" x={1520} y={300} genislik={500}
        boyut={220} />
      <Not t={t} bas={K(1, "LDL")} metin="LDL fell" x={1520} y={255} hiza="orta" genislik={500} agirlik={800} bitis={K(1, "4 milligrams")} />
    </>
  );
};

export default S30;
