// Sahne 54 — özet: kahve ve bekleme süresi.
import React from "react";
import { BaslikBlok, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S54: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const son = K(1, "usual") - 0.2;
  return (
    <>
      <Kamera gorsel="tam/54" pencere={kameraYolu(t, s.sure, [10, 6, 1900], [50, 40, 1820])} />
      <KaynakEtiketi t={t} metin="Benvenga et al. · Thyroid · 2008" bitis={son} />
      <BaslikBlok t={t} bas={K(0, "with the pill")} bitis={son} satirlar={["WITH THE", "PILL"]} x={290} y={200} boyut={80} hiza="orta" />
      <Not t={t} bas={K(0, "lowered")} bitis={son} metin="Lower absorption" x={290} y={355} boyut={36} hiza="orta" genislik={440} renk={RENK.mercan} agirlik={800} />
      <BaslikBlok t={t} bas={K(0, "an hour later")} bitis={son} satirlar={["1 HOUR", "LATER"]} x={1710} y={300} boyut={84} hiza="orta" />
      <Not t={t} bas={K(0, "much like water")} bitis={son} metin="Much like water" x={1710} y={465} boyut={36} hiza="orta" genislik={380} renk={RENK.koyuYesil} agirlik={800} />
      <VurguRozet t={t} bas={K(1, "30")} vurgu="30–60" not="minutes before breakfast" x={300} y={180} genislik={440} boyut={130} />
      <Not t={t} bas={K(1, "usual")} metin="THE USUAL ADVICE" x={300} y={120} hiza="orta" genislik={440} agirlik={800} />
    </>
  );
};

export default S54;
