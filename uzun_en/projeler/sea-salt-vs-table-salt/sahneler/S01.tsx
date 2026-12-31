import React from "react";
import { BaslikBlok, Baslik, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

// Kaşık solda, sağdaki boş kâğıtta soru -> test -> sayı
const S01: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tTest = K(1, "In a test");
  const tSpoon = K(1, "5 gram");
  const tSayi = K(1, "2,000");
  return (
    <>
      <Kamera gorsel="tam/01" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1790])}>
        <Etiket t={t} bas={K(0, "pink salt")} capa={[420, 640]} konum={[300, 300]} metin="PINK SALT" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "pink salt")} bitis={tTest - 0.15} satirlar={["PINK SALT", "FOR HEALTH?"]} x={1500} y={440} boyut={112} hiza="orta" />
      <Baslik t={t} bas={K(1, "31")} bitis={tSpoon - 0.15} metin="31 PINK SALTS" x={1500} y={450} boyut={100} hiza="orta" renk={RENK.lacivert} />
      <Not t={t} bas={K(1, "31") + 0.2} bitis={tSpoon - 0.15} metin="tested in one study" x={1500} y={530} hiza="orta" genislik={600} />
      <BaslikBlok t={t} bas={tSpoon} satirlar={s.meta.baslik!.satirlar} x={1500} y={320} boyut={100} hiza="orta" />
      <VurguRozet t={t} bas={tSayi} vurgu={s.meta.baslik!.vurgu!} not={s.meta.baslik!.not} x={1500} y={530} boyut={150} genislik={560} />
      <Not t={t} bas={K(1, "averaged")} metin="on average" x={1500} y={790} hiza="orta" genislik={400} />
      {s.meta.etiket && <KaynakEtiketi t={t} bas={tTest} metin={s.meta.etiket} />}
    </>
  );
};

export default S01;
