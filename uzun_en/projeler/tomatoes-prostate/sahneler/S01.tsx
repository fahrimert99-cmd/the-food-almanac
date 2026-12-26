// Sahne 1 — sağdaki boş alanda başlık, örneklem sayısı ve –%23 rozeti.
import React from "react";
import { BaslikBlok, KaynakEtiketi, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S01: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/01" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1800])} />
      <BaslikBlok t={t} bas={K(0, "tomato sauce") - 0.1} satirlar={b.satirlar} x={1540} y={170} boyut={88} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "47,365")} vurgu="47,365" not="male health professionals" x={1540} y={340} boyut={84}
        renk={RENK.lacivert} genislik={500} />
      <VurguRozet t={t} bas={K(1, "23 percent")} vurgu={b.vurgu!} not="lower prostate cancer risk" x={1540} y={530} boyut={128}
        renk={RENK.koyuYesil} genislik={500} />
      <Not t={t} bas={K(1, "almost never")} metin="vs. almost never eating it" x={1540} y={776} boyut={34} hiza="orta" agirlik={800} genislik={600} />
      <Not t={t} bas={K(1, "almost never") + 0.6} metin={b.not!} x={1540} y={840} boyut={30} hiza="orta" renk={RENK.mercan} agirlik={800} genislik={600} />
      <KaynakEtiketi t={t} bas={K(1, "In a study")} metin={s.meta.etiket!} />
    </>
  );
};

export default S01;
