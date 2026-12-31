// Sahne 13 — vaka: 54 yaşında adam, günde 1–2 büyük paket yumuşak şeker.
import React from "react";
import { AltSis, Etiket, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S13: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  return (
    <>
      <Kamera gorsel="tam/13" pencere={kameraYolu(t, s.sure, [70, 40, 1760], [130, 80, 1640])}>
        <Etiket t={t} bas={K(1, "large packages")} capa={[560, 560]} konum={[360, 430]} metin="LARGE PACKAGES" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(1, "soft candy")} capa={[960, 800]} konum={[960, 560]} metin="SOFT CANDY" renk={RENK.altin} />
      </Kamera>
      <AltSis a={0.5} />
      <KaynakEtiketi t={t} metin={s.meta.etiket ?? ""} />
      <VurguRozet t={t} bas={K(0, "54-year-old")} bitis={c[1].bas - 0.1} vurgu="54" not="years old" x={960} y={330} genislik={300} />
      <VurguRozet t={t} bas={K(0, "sudden cardiac arrest")} bitis={c[1].bas - 0.1} vurgu="CARDIAC ARREST" not="sudden" x={960} y={580}
        genislik={660} boyut={80} renk={RENK.mercan} />
      <VurguRozet t={t} bas={K(1, "one or two")} vurgu="1–2 A DAY" not="large packages, every single day" x={960} y={130}
        genislik={560} boyut={92} renk={RENK.mercan} />
    </>
  );
};

export default S13;
