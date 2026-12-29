// Sahne 44 — feta, çedar, mozzarella sodyum etiketleri; üstte dönüşen başlık.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S44: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  return (
    <>
      <Kamera gorsel="tam/44" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 20, 1820])}>
        <Etiket t={t} bas={K(0, "320")} capa={[580, 640]} konum={[270, 420]} metin="FETA ≈ 320 mg" renk={RENK.mercan} boyut={32} />
        <Etiket t={t} bas={K(0, "cheddar")} capa={[1330, 500]} konum={[1610, 300]} metin="CHEDDAR ≈ 180 mg" renk={RENK.altin} boyut={32} />
        <Etiket t={t} bas={K(0, "part skim")} capa={[800, 400]} konum={[380, 245]} metin="PART-SKIM MOZZARELLA ≈ 180 mg" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "per ounce")} bitis={c[1].bas - 0.2} metin="SODIUM PER OUNCE" x={960} y={115} boyut={80} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "typical values")} bitis={c[2].bas - 0.2} metin="TYPICAL VALUES · BRANDS DIFFER" x={960} y={115} boyut={72} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(2, "limit salt")} metin="LIMITING SALT?" x={960} y={80} boyut={72} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(2, "worth a look")} metin="CHECK AT THE STORE" x={960} y={160} boyut={46} hiza="orta" renk={RENK.mercan} />
    </>
  );
};

export default S44;
