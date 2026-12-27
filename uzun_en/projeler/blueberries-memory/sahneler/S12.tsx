// Sahne 12 — 2010 çalışması: yaban mersini suyu, 12 hafta, 9 kişi.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S12: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const m = s.meta;
  return (
    <>
      <Kamera gorsel="tam/12" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 0, 1780])}>
        <Etiket t={t} bas={K(0, "wild blueberry juice")} capa={[520, 340]} konum={[890, 260]} metin="WILD BLUEBERRY JUICE" renk={RENK.altin} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "12 weeks")} vurgu={m.baslik?.vurgu ?? "12 WEEKS"} not="juice every day" x={1500} y={620} genislik={480} />
      <BaslikBlok t={t} bas={K(0, "nine")} satirlar={m.baslik?.satirlar ?? ["9 ADULTS"]} x={1500} y={430} boyut={150} hiza="orta" />
      <Not t={t} bas={K(0, "early memory changes")} metin="older, with early memory changes" x={1500} y={525} hiza="orta" genislik={640} />
      {m.etiket && <KaynakEtiketi t={t} metin={m.etiket} bas={K(0, "2010") - 0.2} />}
    </>
  );
};

export default S12;
