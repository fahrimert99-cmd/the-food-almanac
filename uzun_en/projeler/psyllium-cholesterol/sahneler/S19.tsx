// Sahne 19 — porsiyon: 7 g çözünür lif; sağda başlık ve rozet.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S19: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/19" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1800])}>
        <Etiket t={t} bas={K(0, "psyllium husk")} capa={[480, 600]} konum={[260, 900]} metin="PSYLLIUM HUSK" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "only part")} capa={[920, 440]} konum={[1010, 90]} metin="ONLY PART IS SOLUBLE" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={0.4} satirlar={b.satirlar} x={1600} y={190} boyut={104} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "7 grams")} vurgu={b.vurgu!} not={b.not} x={1600} y={410} genislik={440} boyut={140} />
      <Not t={t} bas={K(1, "read")} metin="Read the product's facts panel" x={1600} y={780} hiza="orta" boyut={36} agirlik={800}
        genislik={520} />
    </>
  );
};

export default S19;
