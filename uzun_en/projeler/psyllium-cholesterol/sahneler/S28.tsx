import React from "react";
import { BaslikBlok, Etiket, KaynakEtiketi, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

// Tip 2 diyabet: açlık şekeri
const S28: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/28" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1810])}>
        <Etiket t={t} bas={K(0, "psyllium")} capa={[610, 420]} konum={[910, 230]} metin="PSYLLIUM" renk={RENK.altin} boyut={30} />
        <Etiket t={t} bas={K(0, "before meals")} capa={[840, 690]} konum={[1110, 470]} metin="BEFORE MEALS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "fasting glucose")} capa={[320, 610]} konum={[260, 290]} metin="FASTING GLUCOSE" renk={RENK.mercan} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Not t={t} bas={K(0, "35 randomized")} metin="35 RANDOMIZED STUDIES" x={1600} y={160} hiza="orta" genislik={600} boyut={32} agirlik={800} renk={RENK.altin} />
      <BaslikBlok t={t} bas={K(0, "type 2")} satirlar={b.satirlar} x={1600} y={290} boyut={108} hiza="orta" />
      <Not t={t} bas={K(0, "several weeks")} metin="over several weeks" x={1600} y={480} hiza="orta" genislik={600} />
      <VurguRozet t={t} bas={K(0, "37")} vurgu={b.vurgu!} not={b.not} x={1600} y={560} genislik={460} boyut={130} renk={RENK.koyuYesil} />
    </>
  );
};

export default S28;
