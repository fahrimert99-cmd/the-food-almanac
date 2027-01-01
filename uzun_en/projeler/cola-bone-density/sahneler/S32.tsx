// Sahne 32 — Nurses' Health Study: büyük sayılar
import React from "react";
import { Baslik, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S32: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta;
  return (
    <>
      <Kamera gorsel="tam/32" pencere={kameraYolu(t, s.sure, [0, 30, 1880], [50, 70, 1760])} />
      <Baslik t={t} bas={K(0, "Nurses'")} metin={m.baslik!.satirlar[0]} x={1500} y={200} boyut={100} hiza="orta" renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(0, "73,572")} vurgu={m.baslik!.vurgu!} not={m.baslik!.not} x={1500} y={290} genislik={520} boyut={124} />
      <Not t={t} bas={K(0, "up to")} metin="followed for up to 30 years" x={1500} y={535} hiza="orta" genislik={600} boyut={36} agirlik={800} />
      <VurguRozet t={t} bas={K(1, "1,873")} vurgu="1,873" not="hip fractures" x={1500} y={640} genislik={520} boyut={112} renk={RENK.mercan} />
      <KaynakEtiketi t={t} metin={m.etiket!} />
    </>
  );
};

export default S32;
