// Sahne 26 — 2020 meta-analizi: 7 çalışma, daha küçük düşüşler.
import React from "react";
import { Baslik, BaslikBlok, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S26: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/26" pencere={kameraYolu(t, s.sure, [40, 40, 1840], [0, 20, 1920])} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
      <BaslikBlok t={t} bas={K(0, "seven")} satirlar={b.satirlar} x={1480} y={240} boyut={140} hiza="orta" />
      <Not t={t} bas={K(0, "362")} metin="362 people" x={1480} y={325} boyut={44} hiza="orta" agirlik={800} />
      <Baslik t={t} bas={K(1, "smaller drops")} metin="SMALLER DROPS" x={1480} y={460} boyut={64} renk={RENK.koyuYesil} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "4.7")} vurgu={b.vurgu!} not={b.not} x={1280} y={540} genislik={340} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(1, "4.1")} vurgu="–4.1" not="bottom number" x={1680} y={540} genislik={340} renk={RENK.yesil} />
    </>
  );
};

export default S26;
