// Sahne 45 — günlük miktar: 3–5 g.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S45: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/45" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1780])}>
        <Etiket t={t} bas={K(1, "muscle stores")} capa={[610, 320]} konum={[1010, 250]} metin="CREATINE" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "usual daily")} satirlar={b.satirlar} x={1520} y={260} boyut={112} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "three to five")} vurgu={b.vurgu!} not={b.not} x={1520} y={490} genislik={520} boyut={150} />
      <Not t={t} bas={K(1, "keep muscle stores full")} metin="to keep muscle stores full" x={1520} y={780} hiza="orta" boyut={34} genislik={560} />
      <KaynakEtiketi t={t} bas={K(1, "sports nutrition")} metin={s.meta.etiket!} />
    </>
  );
};

export default S45;
