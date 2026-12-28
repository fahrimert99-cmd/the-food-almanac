// Sahne 22 — Hollanda denemesi (90 hasta): yatarken almak TSH'yi sabaha göre daha çok düşürdü.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S22: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta;
  return (
    <>
      <Kamera gorsel="tam/22" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1810])}>
        <Etiket t={t} bas={K(1, "bedtime")} capa={[600, 612]} konum={[640, 850]} metin="BEDTIME PILL" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "Bedtime")} metin="AT BEDTIME" x={1500} y={240} boyut={132} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={K(1, "Dutch")} metin={m.baslik!.not!} x={1500} y={340} boyut={38} hiza="orta" genislik={700} />
      <VurguRozet t={t} bas={K(1, "90")} vurgu="90" not="patients" x={1500} y={440} genislik={320} boyut={120} />
      <VurguRozet t={t} bas={K(1, "lowered")} vurgu="TSH ↓" not="lowered more than a morning dose" x={1500} y={690} genislik={620}
        boyut={100} renk={RENK.yesil} />
      {m.etiket && <KaynakEtiketi t={t} metin={m.etiket} />}
    </>
  );
};

export default S22;
