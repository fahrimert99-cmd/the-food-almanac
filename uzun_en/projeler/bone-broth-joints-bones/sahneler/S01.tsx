// Sahne 1: kupa solda, sağdaki boş kâğıtta kalsiyum vurgusu.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S01: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta, b = m.baslik!;
  return (
    <>
      <Kamera gorsel="tam/01" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1780])}>
        <Etiket t={t} bas={K(0, "bone broth")} capa={[470, 620]} konum={[220, 330]} metin="BONE BROTH" renk={RENK.altin} />
      </Kamera>
      {m.etiket && <KaynakEtiketi t={t} metin={m.etiket} bas={K(1, "lab tests")} />}
      <BaslikBlok t={t} bas={K(1, "a serving")} satirlar={b.satirlar} x={1500} y={290} boyut={104} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "under 5 percent")} vurgu={b.vurgu!} not={b.not} x={1500} y={510} boyut={180} genislik={520} />
    </>
  );
};

export default S01;
