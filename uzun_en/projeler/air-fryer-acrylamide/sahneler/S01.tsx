// Sahne 1 — kanca: patates, az yağ, –%74.
import React from "react";
import { AltSis, BaslikBlok, Etiket, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S01: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta, b = m.baslik!;
  return (
    <>
      <Kamera gorsel="tam/01" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1780])}>
        <Etiket t={t} bas={K(0, "fries")} capa={[700, 660]} konum={[1180, 620]} metin="FRIES" renk={RENK.altin} bitis={K(1, "deep-fried") - 0.4} />
        <Etiket t={t} bas={K(0, "air fryer")} capa={[835, 410]} konum={[1190, 470]} metin="AIR FRYER" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "deep-fried")} capa={[1210, 930]} konum={[1610, 800]} metin="DEEP FRYING" renk={RENK.mercan} />
      </Kamera>
      <AltSis a={0.7} yukseklik={170} />
      <BaslikBlok t={t} bas={K(0, "fat savings")} satirlar={b.satirlar} x={1430} y={200} boyut={128} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "74")} vurgu={b.vurgu!} not={b.not} x={1660} y={290} boyut={140} genislik={400} />
      {m.etiket && <KaynakEtiketi t={t} metin={m.etiket} bas={K(1, "one small trial")} />}
    </>
  );
};

export default S01;
