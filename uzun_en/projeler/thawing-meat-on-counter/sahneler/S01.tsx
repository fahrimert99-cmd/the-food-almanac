// Sahne 1 — dış yüzey ısınırken orta donuk.
import React from "react";
import { BaslikBlok, Etiket, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S01: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta;
  return (
    <>
      <Kamera gorsel="tam/01" pencere={kameraYolu(t, s.sure, [36, 16, 1870], [56, 40, 1780])}>
        <Etiket t={t} bas={K(0, "outer layer")} capa={[1040, 520]} konum={[1180, 870]} metin="OUTER LAYER" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "center")} capa={[650, 450]} konum={[520, 200]} metin="FROZEN CENTER" renk={RENK.lacivert} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "meat")} satirlar={m.baslik!.satirlar} x={1860} y={250} boyut={90} hiza="sag" />
      <VurguRozet t={t} bas={K(0, "40")} vurgu={m.baslik!.vurgu!} not="the outer layer can pass it" x={1620} y={460} genislik={440} />
      {m.etiket && <KaynakEtiketi t={t} metin={m.etiket} bas={K(0, "USDA") - 0.2} />}
    </>
  );
};

export default S01;
