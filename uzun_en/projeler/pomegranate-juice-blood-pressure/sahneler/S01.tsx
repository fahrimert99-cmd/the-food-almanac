// Sahne 1 — bardak ve manşon: nar suyu üst sayıyı indirebilir.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S01: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tDeneme = K(1, "Across");
  return (
    <>
      <Kamera gorsel="tam/01" pencere={kameraYolu(t, s.sure, [0, 10, 1860], [40, 60, 1740])}>
        <Etiket t={t} bas={K(0, "blood pressure")} capa={[975, 905]} konum={[1330, 880]} metin="BLOOD PRESSURE" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(0, "pomegranate juice")} capa={[560, 330]} konum={[920, 250]} metin="POMEGRANATE JUICE" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "may nudge")} bitis={tDeneme - 0.15} metin="MAY NUDGE IT DOWN" x={1450} y={530} boyut={76} hiza="orta" renk={RENK.koyuYesil} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(1, "14")} />}
      <Baslik t={t} bas={K(1, "14 trials")} metin="ACROSS 14 TRIALS" x={1450} y={340} boyut={60} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "top number")} metin={s.meta.baslik!.satirlar[0]} x={1450} y={455} boyut={116} hiza="orta" renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(1, "about")} vurgu={s.meta.baslik!.vurgu!} not="about 5 points (mmHg), on average" x={1450} y={545}
        boyut={150} genislik={520} />
    </>
  );
};

export default S01;
