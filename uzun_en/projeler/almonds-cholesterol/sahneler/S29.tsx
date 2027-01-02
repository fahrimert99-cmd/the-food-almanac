// Sahne 29 — başlangıç LDL düzeyine göre ortalama düşüş.
import React from "react";
import { Baslik, CubukGrafik, KaynakEtiketi, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S29: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/29" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 0, 1860])} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={K(0, "starting point")} metin={b.satirlar.join(" ")} x={1390} y={200} boyut={104} renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={K(1, "LDL began")} metin="Average LDL drop, in points" x={1390} y={300} boyut={36} renk={RENK.lacivert} hiza="orta" font="inter" />
      <CubukGrafik t={t} bas={K(1, "130")} x={1030} y={480} w={720} h={340} maks={10} cubuklar={[
        { etiket: "", deger: 9, metin: "≈ –9", renk: RENK.koyuYesil, bas: K(1, "9 points") - 0.65 },
        { etiket: "", deger: 4, metin: "≈ –4", renk: RENK.altin, bas: K(2, "4") - 0.75 },
      ]} />
      <Not t={t} bas={K(1, "130")} metin="130 OR HIGHER" x={1210} y={838} boyut={32} agirlik={800} hiza="orta" genislik={340} />
      <Not t={t} bas={K(2, "Below")} metin="BELOW 130" x={1570} y={838} boyut={32} agirlik={800} hiza="orta" genislik={340} />
    </>
  );
};

export default S29;
