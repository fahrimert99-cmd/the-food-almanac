// Sahne 6 — orta boy patates: FDA rakamları sağ sütunda sırayla.
import React from "react";
import { Kamera, BaslikBlok, KaynakEtiketi, Not, VurguRozet, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S06: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/06" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 20, 1800])} />
      <KaynakEtiketi t={t} metin="FDA figures" bas={K(0, "Food and Drug")} />
      <BaslikBlok t={t} bas={K(0, "one medium")} satirlar={b.satirlar} x={1520} y={180} boyut={94} hiza="orta" />
      <Not t={t} bas={K(0, "five ounces")} metin="about 5 ounces" x={1520} y={350} hiza="orta" boyut={40} genislik={600} />
      <Not t={t} bas={K(0, "110")} metin="≈ 110 CALORIES" x={1520} y={420} hiza="orta" boyut={48} agirlik={800} genislik={600} />
      <VurguRozet t={t} bas={K(0, "26")} vurgu={b.vurgu!} not={b.not} x={1520} y={505} genislik={420} boyut={140} />
      <Not t={t} bas={K(0, "mostly starch")} metin="MOSTLY STARCH" x={1520} y={755} hiza="orta" boyut={44} agirlik={800} genislik={600} />
      <Not t={t} bas={K(0, "2 grams")} metin="2 g FIBER" x={1520} y={840} hiza="orta" boyut={54} agirlik={800} renk={RENK.koyuYesil} genislik={600} />
    </>
  );
};

export default S06;
