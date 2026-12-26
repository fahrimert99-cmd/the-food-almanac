// Sahne 28 — pektin tozu denemesi.
import React from "react";
import { BaslikBlok, Etiket, KaynakEtiketi, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S28: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/28" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1830])}>
        <Etiket t={t} bas={K(0, "apples")} capa={[430, 495]} konum={[240, 330]} metin="APPLE PECTIN" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <BaslikBlok t={t} bas={0.3} satirlar={b.satirlar} x={1440} y={200} boyut={112} hiza="orta" />
      <Not t={t} bas={K(0, "mildly high")} metin="People with mildly high cholesterol" x={1440} y={400} hiza="orta" genislik={800} />
      <VurguRozet t={t} bas={K(0, "15 grams")} vurgu={b.vurgu!} not={b.not} x={1220} y={530} genislik={380} />
      <VurguRozet t={t} bas={K(0, "7 to 10")} vurgu="7–10%" not="lower LDL, over 4 weeks" x={1650} y={530} genislik={400} renk={RENK.yesil} />
    </>
  );
};

export default S28;
