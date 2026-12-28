// Sahne 6 — ne kadar yaygın (16/100 ve 33/100)
import React from "react";
import { Baslik, CubukGrafik, Kamera, KaynakEtiketi, Not, SP, RENK, kameraYolu, kelimeZamani } from "../kutuphane";

const S06: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta;
  const t16 = K(1, "16"), t60 = K(1, "among people"), t33 = K(1, "33");
  return (
    <>
      <Kamera gorsel="tam/06" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1820])} />
      {m.etiket && <KaynakEtiketi t={t} metin={m.etiket} bas={K(1, "About")} />}
      <Baslik t={t} bas={K(0, "common")} metin="IT IS COMMON" x={1570} y={180} boyut={96} hiza="orta" renk={RENK.lacivert} />
      <Not t={t} bas={K(1, "American adults")} metin="adults with symptoms" x={1570} y={260} boyut={34} hiza="orta" genislik={600} />
      <CubukGrafik t={t} bas={t16} x={1260} y={450} w={620} h={330} maks={36} cubuklar={[
        { etiket: "ALL ADULTS", deger: 16, metin: "16 in 100", renk: RENK.koyuYesil, bas: t16 },
        { etiket: "60 AND OLDER", deger: 33, metin: "33 in 100", renk: RENK.mercan, bas: Math.max(t60, t33 - 0.4) },
      ]} />
      <Not t={t} bas={K(2, "plenty")} metin="You have plenty of company" x={1570} y={868} boyut={40} hiza="orta" genislik={640}
        agirlik={800} renk={RENK.koyuYesil} />
    </>
  );
};

export default S06;
