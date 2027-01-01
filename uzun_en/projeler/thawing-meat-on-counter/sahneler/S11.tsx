// Sahne 11 — USDA: tezgâhta ve sıcak suda çözme yok; en çok 2 saat.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S11: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta, b = m.baslik!;
  return (
    <>
      <Kamera gorsel="tam/11" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])}>
        <Etiket t={t} bas={K(1, "hot water")} capa={[320, 480]} konum={[270, 240]} metin="NOT IN HOT WATER" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "room temperature")} capa={[940, 420]} konum={[1150, 180]} metin="ROOM TEMPERATURE" renk={RENK.altin} />
      </Kamera>
      {m.etiket && <KaynakEtiketi t={t} metin={m.etiket} />}
      <Not t={t} bas={K(0, "advice")} metin="THE USDA'S ADVICE" x={1500} y={190} boyut={32} renk={RENK.altin} hiza="orta" agirlik={800} />
      <BaslikBlok t={t} bas={K(1, "Never thaw")} satirlar={["NEVER THAW"]} x={1500} y={310} boyut={104} hiza="orta" renkler={[RENK.mercan]} />
      <BaslikBlok t={t} bas={K(1, "on the counter")} satirlar={b.satirlar} x={1500} y={440} boyut={92} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "two hours")} vurgu={b.vurgu!} not={b.not} x={1500} y={660} genislik={500} boyut={120} />
    </>
  );
};

export default S11;
