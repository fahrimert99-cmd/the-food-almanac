// Sahne 48 — günde yaklaşık 10 g; ürünler farklı.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Not, RENK, SP, VurguRozet, Panel, kameraYolu, kelimeZamani } from "../kutuphane";

const S48: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const urun = K(1, "store-brand");
  return (
    <>
      <Kamera gorsel="tam/48" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 40, 1800])}>
        <Etiket t={t} bas={K(1, "teaspoon")} metin="TEASPOON" capa={[710, 755]} konum={[420, 915]} renk={RENK.koyuYesil} />
      </Kamera>
      {/* görseldeki dikey kâğıt ek yerini gizler */}
      <Panel a={1} genislik={980} opak={1} />
      <BaslikBlok t={t} bas={0.2} satirlar={b.satirlar} x={1550} y={180} boyut={112} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "10 grams")} bitis={urun - 0.2} vurgu="≈ 10 G" not="a day, the studied amount" x={1550} y={300}
        genislik={520} boyut={130} />
      <Not t={t} bas={K(0, "products differ")} bitis={urun - 0.2} metin={b.not!} x={1550} y={560} hiza="orta" genislik={600} />
      <Not t={t} bas={urun} metin="ONE STORE-BRAND LABEL" x={1550} y={300} hiza="orta" genislik={640} agirlik={800} renk={RENK.altin} />
      <VurguRozet t={t} bas={K(1, "6 grams")} vurgu="6 G" not="psyllium per teaspoon dose" x={1550} y={360} genislik={520} boyut={130}
        renk={RENK.koyuYesil} />
      <Not t={t} bas={K(1, "one to three")} metin="Taken 1–3 times daily" x={1550} y={620} hiza="orta" genislik={640} agirlik={800}
        boyut={40} />
    </>
  );
};

export default S48;
