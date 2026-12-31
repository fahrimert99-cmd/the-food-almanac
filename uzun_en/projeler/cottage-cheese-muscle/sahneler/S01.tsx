// Sahne 1 — yatmadan önce kâse; sağdaki boş kâğıtta başlık ve çalışma sonucu.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S01: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tDoz = K(1, "40 grams"), tUcte = K(1, "about a third");
  return (
    <>
      <Kamera gorsel="tam/01" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1830])}>
        <Etiket t={t} bas={K(0, "cottage cheese")} capa={[470, 640]} konum={[330, 990 - 90]} metin="COTTAGE CHEESE" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "bedtime")} satirlar={s.meta.baslik!.satirlar} x={1450} y={220} boyut={132} hiza="orta" />
      <Not t={t} bas={K(1, "older men")} metin={s.meta.baslik!.not!} x={1450} y={455} boyut={38} hiza="orta" genislik={800} />
      <VurguRozet t={t} bas={tDoz} vurgu="40 g" not="casein before sleep" x={1450} y={525} boyut={92} genislik={520} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={tUcte} vurgu="≈ ⅓ MORE" not="overnight muscle building than placebo" x={1450} y={720} boyut={92} genislik={640} />
      <KaynakEtiketi t={t} bas={K(1, "In a trial")} metin={s.meta.etiket!} />
    </>
  );
};

export default S01;
