// Sahne 56 — kuruyemiş ve LDL; fıstık ezmesi için kanıt zayıf.
import React from "react";
import { AdimAkisi, Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S56: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const gec = c[1].bas - 0.1;
  return (
    <>
      <Kamera gorsel="tam/56" pencere={kameraYolu(t, s.sure, [20, 12, 1880], [80, 45, 1760])}>
        <Etiket t={t} bas={K(0, "LDL")} bitis={gec} capa={[1400, 660]} konum={[1660, 390]} metin="LDL CHOLESTEROL" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "peanut butter")} capa={[900, 610]} konum={[250, 400]} metin="PEANUT BUTTER" renk={RENK.altin} />
      </Kamera>
      {/* 1. cümle: deneyler, küçük düşüş */}
      <Baslik t={t} bas={K(0, "Trials")} bitis={gec} metin="TRIALS SUGGEST" x={960} y={64} boyut={30} hiza="orta" renk={RENK.altin} font="inter" aralik={6} />
      <Baslik t={t} bas={K(0, "lower")} bitis={gec} metin="LDL: A LITTLE LOWER" x={960} y={150} boyut={88} hiza="orta" renk={RENK.koyuYesil} />
      {t < c[1].bas + 0.3 && (
        <div style={{ opacity: Math.max(0, Math.min(1, (c[1].bas - t) / 0.3)) }}>
          <AdimAkisi t={t} x={960} y={915} boyut={32} numarali={false} adimlar={[
            { bas: K(0, "replace"), metin: "SATURATED FAT", renk: RENK.mercan },
            { bas: K(0, "saturated") + 0.35, metin: "NUTS", renk: RENK.yesil },
          ]} />
        </div>
      )}
      {/* 2. cümle: tek başına fıstık ezmesi */}
      <Baslik t={t} bas={K(1, "evidence")} metin="PEANUT BUTTER ALONE" x={960} y={64} boyut={30} hiza="orta" renk={RENK.altin} font="inter" aralik={6} />
      <Baslik t={t} bas={K(1, "thin")} metin="THIN EVIDENCE" x={960} y={150} boyut={88} hiza="orta" renk={RENK.lacivert} />
    </>
  );
};

export default S56;
