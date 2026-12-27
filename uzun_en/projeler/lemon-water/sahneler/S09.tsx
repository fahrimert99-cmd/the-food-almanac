// Sahne 9 — 2015 eleştirel derleme: boş terazi.
import React from "react";
import { BaslikBlok, Etiket, KaynakEtiketi, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S09: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  return (
    <>
      <Kamera gorsel="tam/09" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1800])}>
        <Etiket t={t} bas={K(1, "very little")} capa={[390, 700]} konum={[430, 190]} metin="VERY LITTLE EVIDENCE" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "no randomized")} capa={[1010, 690]} konum={[1140, 320]} metin="NO RANDOMIZED TRIALS" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "commercial")} capa={[1550, 720]} konum={[1640, 300]} metin="COMMERCIAL DETOX" renk={RENK.lacivert} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <BaslikBlok t={t} bas={K(0, "critical review")} satirlar={b.satirlar} x={1840} y={160} boyut={96} hiza="sag" />
      <Not t={t} bas={K(0, "critical review") + 0.4} bitis={K(1, "no randomized") - 0.3} metin="a 2015 critical review" x={1840} y={220} hiza="sag" />
    </>
  );
};

export default S09;
