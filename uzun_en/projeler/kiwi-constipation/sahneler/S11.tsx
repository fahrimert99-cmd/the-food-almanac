// Sahne 11 — üç grup: kivi, kuru erik, psyllium.
import React from "react";
import { Baslik, Etiket, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S11: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/11" pencere={kameraYolu(t, s.sure, [20, 12, 1880], [60, 34, 1800])}>
        <Etiket t={t} bas={K(0, "two green")} capa={[380, 700]} konum={[380, 855]} metin="2 GREEN KIWIS" renk={RENK.yesil} boyut={34} />
        <Etiket t={t} bas={K(1, "twelve prunes")} capa={[960, 710]} konum={[960, 855]} metin="ABOUT 12 PRUNES" renk={RENK.altin} boyut={34} />
        <Etiket t={t} bas={K(2, "12 grams")} capa={[1530, 690]} konum={[1530, 855]} metin="12 G PSYLLIUM" renk={RENK.mercan} boyut={34} />
      </Kamera>
      <Baslik t={t} bas={K(0, "Each day")} metin="EACH DAY · 4 WEEKS" x={960} y={135} boyut={92} renk={RENK.lacivert} hiza="orta" />
      <Not t={t} bas={K(2, "pharmacy")} metin="Psyllium: the fiber in many pharmacy powders" x={960} y={195} hiza="orta" genislik={1000} boyut={32} />
    </>
  );
};

export default S11;
