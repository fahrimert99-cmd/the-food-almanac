import React from "react";
import { Etiket, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

// Sahne 18 — yabani yaban mersini tozu; 61 kişi, 65–80 yaş, 12 hafta.
const S18: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/18" pencere={kameraYolu(t, s.sure, [20, 12, 1880], [80, 30, 1760])}>
        <Etiket t={t} bas={K(0, "wild blueberry powder")} capa={[960, 470]} konum={[960, 250]} metin="WILD BLUEBERRY POWDER" renk={RENK.yesil} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "2023")} vurgu="2023" x={190} y={130} boyut={76} genislik={260} renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(0, "61")} vurgu="61" not="healthy adults" x={1720} y={140} genislik={300} />
      <VurguRozet t={t} bas={K(0, "65")} vurgu="65–80" not="years old" x={200} y={720} boyut={84} genislik={300} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(0, "12")} vurgu="12" not="weeks" x={1720} y={720} genislik={260} renk={RENK.koyuYesil} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
    </>
  );
};

export default S18;
