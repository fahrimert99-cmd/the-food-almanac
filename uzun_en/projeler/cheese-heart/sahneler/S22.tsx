// Sahne 22 — 2018 İrlanda denemesi: aynı süt yağı, farklı biçimler.
import React from "react";
import { BaslikBlok, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S22: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t40 = K(1, "40 grams");
  return (
    <>
      <Kamera gorsel="tam/22" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])}>
        <Etiket t={t} bas={K(1, "different forms")} capa={[420, 420]} konum={[370, 240]} metin="CHEESE" renk={RENK.altin} boyut={32} />
        <Etiket t={t} bas={K(1, "forms")} capa={[340, 670]} konum={[230, 900]} metin="BUTTER" renk={RENK.mercan} boyut={32} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <BaslikBlok t={t} bas={0.3} satirlar={["SAME FAT,", "NEW FORM"]} x={1470} y={220} boyut={108} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "164")} vurgu="164" not="overweight adults" x={1470} y={480} genislik={460} boyut={140} bitis={t40 - 0.4} />
      <Not t={t} bas={K(0, "aged 50")} metin="AGED 50 AND OLDER" x={1470} y={760} boyut={36} agirlik={800} hiza="orta" genislik={600}
        bitis={t40 - 0.4} />
      <VurguRozet t={t} bas={t40} vurgu="≈40 g" not="dairy fat a day" x={1470} y={480} genislik={460} boyut={130} />
      <Not t={t} bas={K(1, "six weeks")} metin="FOR SIX WEEKS" x={1470} y={760} boyut={40} agirlik={800} hiza="orta" genislik={600} />
    </>
  );
};

export default S22;
