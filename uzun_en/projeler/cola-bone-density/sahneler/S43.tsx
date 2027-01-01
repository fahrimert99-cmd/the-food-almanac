// Sahne 43 — Framingham: süt az değil, ama toplam kalsiyum ve meyve suyu biraz daha az.
import React from "react";
import { BaslikBlok, Etiket, KaynakEtiketi, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S43: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/43" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])}>
        <Etiket t={t} bas={K(0, "daily")} capa={[370, 300]} konum={[700, 180]} metin="DAILY COLA" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "less milk")} capa={[660, 500]} konum={[960, 350]} metin="NOT LESS MILK" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "fruit juice")} capa={[900, 640]} konum={[1230, 560]} metin="LESS FRUIT JUICE" renk={RENK.altin} />
      </Kamera>
      <KaynakEtiketi t={t} metin="Framingham data" bas={K(0, "Framingham")} />
      <BaslikBlok t={t} bas={K(1, "somewhat")} satirlar={s.meta.baslik?.satirlar ?? []} x={1840} y={200} boyut={96} hiza="sag" />
      <Not t={t} bas={K(1, "calcium")} metin="somewhat less calcium" x={1840} y={375} hiza="sag" boyut={36} />
    </>
  );
};

export default S43;
