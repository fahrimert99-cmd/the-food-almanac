// Sahne 37 — sağ sütunda sonuç rozetleri, sonra uyarılar.
import React from "react";
import { BaslikBlok, Baslik, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S37: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const b = s.meta.baslik;
  const t2 = c[2].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/37" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 50, 1810])} />
      <BaslikBlok t={t} bas={0.3} bitis={t2} satirlar={b?.satirlar ?? []} x={1560} y={190} boyut={96} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "66 percent")} bitis={t2} vurgu={b?.vurgu ?? ""} not={b?.not} x={1560} y={270} genislik={500} boyut={120} />
      <VurguRozet t={t} bas={K(0, "more than half")} bitis={t2} vurgu="OVER HALF" not="drop in phthalate breakdown products" x={1560} y={515}
        genislik={500} boyut={76} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "climbed back")} bitis={t2} metin="BPA CLIMBED BACK" x={1560} y={775} boyut={60} hiza="orta" renk={RENK.mercan} />
      <Not t={t} bas={K(1, "old diet")} bitis={t2} metin="when the old diet returned" x={1560} y={820} hiza="orta" genislik={560} />
      <Baslik t={t} bas={K(2, "included children")} metin="INCLUDED CHILDREN" x={1560} y={390} boyut={72} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(2, "much younger")} metin="MUCH YOUNGER" x={1560} y={530} boyut={84} hiza="orta" renk={RENK.koyuYesil} />
      <Not t={t} bas={K(2, "than many")} metin="than many of our viewers" x={1560} y={595} hiza="orta" genislik={560} />
    </>
  );
};

export default S37;
