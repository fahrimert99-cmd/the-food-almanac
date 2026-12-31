// Sahne 38 — ortalama 3.400 mg, sınır 2.300 mg'ın altı.
import React from "react";
import { BaslikBlok, KaynakEtiketi, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S38: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/38" pencere={kameraYolu(t, s.sure, [0, 0, 1900], [50, 30, 1780])} />
      <KaynakEtiketi t={t} metin={s.meta.etiket ?? ""} />
      <BaslikBlok t={t} bas={K(0, "average")} satirlar={s.meta.baslik?.satirlar ?? []} x={1530} y={170} boyut={96} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "3,400")} vurgu="3,400" not="mg a day, average American" x={1530} y={380} genislik={520} boyut={130}
        renk={RENK.mercan} />
      <Not t={t} bas={K(1, "limit")} metin="Government limit for adults" x={1530} y={640} hiza="orta" genislik={600} agirlik={800} />
      <VurguRozet t={t} bas={K(1, "less than")} vurgu="<2,300" not="milligrams a day" x={1530} y={695} genislik={520}
        renk={RENK.koyuYesil} />
    </>
  );
};

export default S38;
