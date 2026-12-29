// Sahne 28 — omurga ve kalçada yoğunluk arttı; ama bu bir takviye, çorba değil.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, Not, Panel, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S28: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const t3 = c[2].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/28" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1840])}>
        {/* görseldeki kâğıt tonu dikişini örter */}
        <Panel a={1} taraf="sag" genislik={1000} opak={1} />
        <Etiket t={t} bas={K(0, "spine")} capa={[480, 320]} konum={[1020, 190]} metin="SPINE" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "hip")} capa={[650, 520]} konum={[1040, 480]} metin="HIP" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "supplement")} capa={[1010, 885]} konum={[1330, 890]} metin="SUPPLEMENT" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "soup")} capa={[870, 790]} konum={[1290, 690]} metin="NOT THIS SOUP" renk={RENK.mercan} />
      </Kamera>
      <VurguRozet t={t} bas={K(0, "rose")} bitis={t3} vurgu="DENSITY ↑" not="collagen group vs. placebo" x={1520} y={260} genislik={520} boyut={88} renk={RENK.koyuYesil} />
      <Ikon t={t} bas={K(1, "encouraging")} bitis={t3} ad="onay" x={1520} y={540} />
      <Not t={t} bas={K(1, "encouraging")} bitis={t3} metin="ENCOURAGING" x={1520} y={610} hiza="orta" genislik={420} agirlik={800} />
      <BaslikBlok t={t} bas={K(2, "supplement")} satirlar={s.meta.baslik!.satirlar} x={1860} y={280} boyut={110} hiza="sag" />
    </>
  );
};

export default S28;
