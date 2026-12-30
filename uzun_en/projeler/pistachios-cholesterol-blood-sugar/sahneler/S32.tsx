// Sahne 32 — aylar boyunca: ikinci 2023 analizi, 8 deneme, 535 kişi.
import React from "react";
import { Baslik, Etiket, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S32: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/32" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 20, 1840])}>
        <Etiket t={t} bas={K(0, "eating them")} capa={[1210, 650]} konum={[1660, 880]} metin="PISTACHIOS" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "months")} metin="OVER MONTHS?" x={960} y={98} boyut={92} renk={RENK.koyuYesil} hiza="orta" />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(1, "2023")} />}
      <VurguRozet t={t} bas={K(1, "8 trials")} vurgu="8" not="trials pooled" x={200} y={180} genislik={300} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(1, "535")} vurgu="535" not="people" x={1710} y={180} genislik={300} />
    </>
  );
};

export default S32;
