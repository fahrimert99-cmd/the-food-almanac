// Sahne 54 — yatmadan önce kazein: kısa ve uzun çalışmalar.
import React from "react";
import { Baslik, Etiket, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S54: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const degis = K(1, "Two") - 0.15;
  const son = K(1, "so your") - 0.1;
  return (
    <>
      {/* sağ alttaki imza pencere dışında */}
      <Kamera gorsel="tam/54" pencere={kameraYolu(t, s.sure, [20, 0, 1720], [60, 0, 1660])}>
        <Etiket t={t} bas={K(1, "daily total")} capa={[1270, 700]} konum={[1500, 470]} metin="DAILY TOTAL" renk={RENK.yesil} boyut={34} />
        <Etiket t={t} bas={K(1, "strength")} capa={[450, 620]} konum={[360, 340]} metin="STRENGTH TRAINING" renk={RENK.altin} boyut={34} />
      </Kamera>
      <KaynakEtiketi t={t} metin="Kouw et al., 2017" bitis={degis} />
      <Baslik t={t} bas={K(0, "casein")} bitis={degis} metin="BEDTIME CASEIN" x={60} y={185} boyut={82} renk={RENK.lacivert} />
      <Not t={t} bas={K(0, "raised")} bitis={degis} metin="Overnight muscle building ↑" x={64} y={245} boyut={34} agirlik={800} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(0, "40")} bitis={degis} vurgu="40 g" not="older men" x={300} y={320} genislik={300} />
      <Baslik t={t} bas={K(1, "Two longer")} bitis={son} metin="2 LONGER TRIALS" x={60} y={185} boyut={80} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "no extra")} bitis={son} metin="NO EXTRA MUSCLE" x={60} y={290} boyut={80} renk={RENK.mercan} />
    </>
  );
};

export default S54;
