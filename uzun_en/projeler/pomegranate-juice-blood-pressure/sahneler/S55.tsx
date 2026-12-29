// Sahne 55 — özet: üst sayı ortalama ~5 puan düşüyor; kanıt zayıf. Sağdaki boş kâğıt kullanılır.
import React from "react";
import { Baslik, Etiket, Kamera, Liste, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S55: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik;
  return (
    <>
      <Kamera gorsel="tam/55" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])}>
        <Etiket t={t} bas={K(0, "pomegranate juice")} bitis={K(1, "The studies") - 0.2} capa={[560, 210]} konum={[830, 140]}
          metin="POMEGRANATE JUICE" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "pooled")} metin="POOLED TRIALS" x={1404} y={210} boyut={30} hiza="orta" renk={RENK.altin} font="inter" aralik={6} />
      <Baslik t={t} bas={K(0, "lowered")} metin={b?.satirlar[0] ?? "MODEST DROP"} x={1400} y={310} boyut={112} hiza="orta" renk={RENK.lacivert} />
      <Not t={t} bas={K(0, "top")} metin="top blood pressure number" x={1400} y={385} hiza="orta" genislik={700} />
      <VurguRozet t={t} bas={K(0, "about")} vurgu={b?.vurgu ?? "–5"} not={b?.not} x={1400} y={460} genislik={440} boyut={150} />
      <Liste t={t} x={1150} y={745} aralik={86} boyut={36} isaret="nokta" genislik={700} ogeler={[
        { bas: K(1, "mostly small"), metin: "STUDIES MOSTLY SMALL", renk: RENK.altin },
        { bas: K(1, "one review"), metin: "ONE REVIEW: WEAK EVIDENCE", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S55;
