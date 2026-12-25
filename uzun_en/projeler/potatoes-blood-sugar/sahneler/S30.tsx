// Sahne 30 — üst malzemeler: sade fırın patates en yüksek; her ekleme GI'yi düşürdü.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S30: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/30" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1800])}>
        <Etiket t={t} bas={K(1, "cheddar")} capa={[270, 420]} konum={[230, 270]} metin="CHEDDAR" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "chili")} capa={[640, 540]} konum={[640, 270]} metin="CHILI" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "baked beans")} capa={[920, 560]} konum={[880, 1010 - 110]} metin="BAKED BEANS" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "tuna")} capa={[1050, 420]} konum={[1180, 270]} metin="TUNA" renk={RENK.yesil} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <BaslikBlok t={t} bas={K(0, "toppings")} satirlar={b.satirlar} x={1860} y={260} boyut={112} hiza="sag" />
      <Liste t={t} x={1320} y={560} boyut={34} aralik={110} genislik={540} isaret="nokta" ogeler={[
        { bas: K(2, "plain potato"), metin: "Plain potato: highest", renk: RENK.mercan },
        { bas: K(2, "every topping"), metin: "Every topping: lower GI", renk: RENK.yesil },
      ]} />
    </>
  );
};

export default S30;
