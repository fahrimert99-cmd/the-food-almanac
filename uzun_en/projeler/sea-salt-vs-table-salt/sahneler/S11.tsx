// Sahne 11 — ölçek: bir çay kaşığı sofra tuzundaki sodyum.
import React from "react";
import { BaslikBlok, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S11: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const son = c[2].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/11" pencere={kameraYolu(t, s.sure, [0, 10, 1900], [30, 60, 1780])} />
      <KaynakEtiketi t={t} bas={K(0, "American Heart")} metin="American Heart Association" />
      <BaslikBlok t={t} bas={K(0, "teaspoon of table salt")} satirlar={s.meta.baslik!.satirlar} x={1400} y={200} boyut={96} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "2,400")} bitis={son} vurgu="≈2,400" not="mg sodium in 1 teaspoon" x={1400} y={400} genislik={520} boyut={130} />
      <VurguRozet t={t} bas={K(1, "600")} bitis={son} vurgu="≈600" not="mg sodium in ¼ teaspoon" x={1400} y={660} genislik={440}
        boyut={100} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(2, "weighs more")} vurgu="> 5 g" not="one full teaspoon of fine salt" x={1400} y={430} genislik={540}
        boyut={150} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(2, "laboratory figure")} vurgu="5 g" not="the spoonful in the lab figure" x={1400} y={720} genislik={440}
        boyut={80} renk={RENK.gri} />
    </>
  );
};

export default S11;
