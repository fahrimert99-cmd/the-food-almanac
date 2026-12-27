// Sahne 36 — uyku bölümü: 124 binden fazla Amerikalının zaman günlükleri.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S36: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/36" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        <Etiket t={t} bas={K(1, "daily time diaries")} capa={[560, 420]} konum={[240, 520]} metin="TIME DIARIES" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "sleep itself")} metin="NOW," x={90} y={220} boyut={88} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "sleep itself") + 0.2} metin="SLEEP" x={90} y={340} boyut={130} renk={RENK.koyuYesil} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(1, "Researchers")} />}
      <VurguRozet t={t} bas={K(1, "124 thousand")} vurgu="124,000+" not="Americans" x={1660} y={250} genislik={420} boyut={100}
        renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(1, "aged")} vurgu="15–85" not="years old" x={1660} y={560} genislik={320} boyut={96} />
    </>
  );
};

export default S36;
