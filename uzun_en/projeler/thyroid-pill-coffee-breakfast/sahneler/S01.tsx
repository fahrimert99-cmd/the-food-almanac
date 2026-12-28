// Sahne 1 — kahve + hap açılışı; sağda başlık ve emilim rozeti.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S01: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/01" pencere={kameraYolu(t, s.sure, [28, 18, 1870], [40, 40, 1800])}>
        <Etiket t={t} bas={K(0, "coffee")} capa={[430, 650]} konum={[240, 330]} metin="COFFEE" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "thyroid pill")} capa={[815, 840]} konum={[1080, 700]} metin="THYROID PILL" renk={RENK.mercan} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(1, "small study")} />}
      <BaslikBlok t={t} bas={K(0, "coffee")} satirlar={s.meta.baslik!.satirlar} x={1850} y={270} boyut={120} hiza="sag" />
      <Not t={t} bas={K(1, "small study")} metin="In a small study" x={1560} y={520} boyut={36} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "a quarter")} vurgu="1/4 – 1/3" not="less medicine absorbed" x={1560} y={590} genislik={520} />
    </>
  );
};

export default S01;
