// Sahne 29 — domuz/sığır ürünleri ve sade hindi; görsel türü belli etmediği için dilimlere etiket konmaz.
import React from "react";
import { AdimAkisi, Baslik, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S29: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t2 = K(1, "Plain deli turkey"), t3 = K(2, "And if turkey");
  return (
    <>
      <Kamera gorsel="tam/29" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1840])} />
      <Baslik t={t} bas={K(0, "pork")} bitis={t2 - 0.25} metin="MUCH OF IT: PORK & BEEF" x={960} y={130} boyut={88} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={t2} bitis={t3 - 0.25} metin="PLAIN TURKEY: STUDIED LESS" x={960} y={130} boyut={88} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={t3} metin="TURKEY EATERS, TOO" x={960} y={130} boyut={88} hiza="orta" renk={RENK.koyuYesil} />
      {t < t3 && (
        <AdimAkisi t={t} x={960} y={900} numarali={false} adimlar={[
          { bas: K(1, "processed meat"), metin: "USUALLY STILL PROCESSED MEAT", renk: RENK.mercan },
        ]} />
      )}
      {t >= t3 && (
        <AdimAkisi t={t} x={960} y={900} adimlar={[
          { bas: K(2, "next two"), metin: "SODIUM", renk: RENK.altin },
          { bas: K(2, "concerns"), metin: "LISTERIA", renk: RENK.mercan },
        ]} />
      )}
    </>
  );
};

export default S29;
