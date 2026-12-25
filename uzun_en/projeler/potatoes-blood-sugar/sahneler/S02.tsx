// Sahne 2 — belirgin bağ yok, ama sıcak sade patates hızlı yükseltebilir.
import React from "react";
import { Etiket, Kamera, BaslikBlok, Liste, Not, Ikon, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S02: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta;
  const tYet = K(1, "Yet");
  return (
    <>
      <Kamera gorsel="tam/02" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 40, 1780])}>
        <Etiket t={t} bas={K(1, "plain hot potato")} capa={[560, 420]} konum={[230, 200]} metin="PLAIN, HOT POTATO" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "blood sugar")} capa={[1020, 735]} konum={[1330, 850]} metin="BLOOD SUGAR ↑" renk={RENK.mercan} />
      </Kamera>
      <Liste t={t} x={1280} y={280} aralik={100} boyut={46} isaret="nokta" genislik={560} ogeler={[
        { bas: K(0, "Baked"), metin: "BAKED", bitis: tYet - 0.15 },
        { bas: K(0, "boiled"), metin: "BOILED", bitis: tYet - 0.15 },
        { bas: K(0, "mashed"), metin: "MASHED", bitis: tYet - 0.15 },
      ]} />
      <Not t={t} bas={K(0, "no clear link")} bitis={tYet - 0.15} metin="NO CLEAR LINK" x={1280} y={600} boyut={54} agirlik={800} renk={RENK.koyuYesil} genislik={600} />
      <BaslikBlok t={t} bas={tYet} satirlar={m.baslik!.satirlar} x={1470} y={300} boyut={110} hiza="orta" />
      <Ikon t={t} bas={K(1, "fast")} ad="uyari" x={1470} y={560} boyut={130} zemin={RENK.altin} />
    </>
  );
};

export default S02;
