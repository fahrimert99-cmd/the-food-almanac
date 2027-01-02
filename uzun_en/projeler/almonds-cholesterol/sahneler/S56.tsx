// Sahne 56 — özet: havuzlanmış çalışmalarda LDL yaklaşık 5 mg/dL düştü.
import React from "react";
import { Baslik, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S56: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/56" pencere={kameraYolu(t, s.sure, [40, 22, 1840], [90, 50, 1740])}>
        <Etiket t={t} bas={K(0, "almonds")} metin="ALMONDS" renk={RENK.altin} capa={[620, 520]} konum={[450, 360]} />
      </Kamera>
      <Baslik t={t} bas={K(0, "pooled trials")} metin="POOLED TRIALS" x={960} y={150} boyut={100} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(0, "LDL")} metin="LDL CHOLESTEROL" x={960} y={260} boyut={72} renk={RENK.koyuYesil} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "about 5")} vurgu="≈ –5" not="mg/dL on average" x={200} y={520} genislik={320} renk={RENK.yesil} />
      <VurguRozet t={t} bas={K(0, "possibly more")} vurgu="130+" not="starting LDL" x={1690} y={440} genislik={340} />
      <Not t={t} bas={K(0, "possibly more") + 0.3} metin="Possibly more drop" x={1690} y={660} hiza="orta" boyut={32} agirlik={800} genislik={340} />
    </>
  );
};

export default S56;
