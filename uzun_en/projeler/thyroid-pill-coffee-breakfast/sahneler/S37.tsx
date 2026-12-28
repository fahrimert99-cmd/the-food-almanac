// Sahne 37 — süt: 10 sağlıklı yetişkin, 12 oz bardak, yaklaşık %8 düşüş.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S37: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/37" pencere={kameraYolu(t, s.sure, [20, 55, 1860], [60, 66, 1800])}>
        <Etiket t={t} bas={K(1, "12 ounce")} capa={[640, 560]} konum={[300, 650]} metin="12 OZ · 2% MILK" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "medicine")} capa={[1000, 955]} konum={[1420, 930]} metin="WITH THE PILL" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(1, "ten healthy")} satirlar={["10 HEALTHY", "ADULTS"]} x={260} y={250} boyut={76} hiza="orta" />
      <VurguRozet t={t} bas={K(1, "lowered")} vurgu="≈ 8%" not="lower absorption" x={1710} y={270} renk={RENK.mercan} genislik={360} />
      <Not t={t} bas={K(2, "smaller effect")} metin="Smaller, but still real" x={1750} y={520} hiza="orta" genislik={240} agirlik={800} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} />
    </>
  );
};

export default S37;
