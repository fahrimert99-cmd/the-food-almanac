// Sahne 22 — tavsiye işe yaradı: bir grup günde ~125 g fazla, diğeri ~50 g az yedi.
import React from "react";
import { Baslik, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S22: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t125 = K(1, "125");
  return (
    <>
      <Kamera gorsel="tam/22" pencere={kameraYolu(t, s.sure, [30, 16, 1850], [80, 46, 1760])} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={K(0, "worked")} bitis={t125 - 0.15} metin="IT WORKED" x={960} y={140} boyut={96} hiza="orta" renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={t125} vurgu="≈ +125 g" not="more fruit a day · one group" x={1400} y={130} genislik={440} boyut={96} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(1, "50")} vurgu="≈ –50 g" not="less · the other group" x={220} y={130} genislik={340} boyut={80} renk={RENK.mercan} />
    </>
  );
};

export default S22;
