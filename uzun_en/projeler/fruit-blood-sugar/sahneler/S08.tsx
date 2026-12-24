// Sahne 8 — raf: asıl soru (hangi meyve, hangi biçim, ne kadar) ve videonun üç durağı.
import React from "react";
import { AdimAkisi, Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S08: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g1 = K(1, "which fruit") - 0.3, g2 = K(2, "We'll look") - 0.2;
  return (
    <>
      <Kamera gorsel="tam/08" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        <Etiket t={t} bas={K(1, "which fruit")} capa={[450, 620]} konum={[350, 340]} metin="WHICH FRUIT?" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "what form")} capa={[1020, 420]} konum={[880, 210]} metin="WHAT FORM?" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "how much")} capa={[1480, 520]} konum={[1700, 290]} metin="HOW MUCH?" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "real question")} bitis={g1} metin="THE REAL QUESTION" x={660} y={90} boyut={88} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "whether fruit")} bitis={g1} metin="ISN'T WHETHER IT HAS SUGAR" x={660} y={188} boyut={48} hiza="orta" renk={RENK.mercan} />
      {t >= g2 && (
        <AdimAkisi t={t} x={960} y={1000 - 90} boyut={28} adimlar={[
          { bas: K(2, "very large study"), metin: "LARGE STUDY", renk: RENK.lacivert },
          { bas: K(2, "real experiment"), metin: "EXPERIMENT", renk: RENK.yesil },
          { bas: K(2, "serving sizes"), metin: "SERVING SIZES", renk: RENK.altin },
        ]} />
      )}
    </>
  );
};

export default S08;
