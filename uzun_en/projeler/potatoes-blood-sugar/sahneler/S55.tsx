// Sahne 55 — özet: küçük öğün testleri ve tatlı patates.
import React from "react";
import { AdimAkisi, Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S55: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const gec = c[1].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/55" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        <Etiket t={t} bas={K(1, "Sweet potatoes")} capa={[1330, 390]} konum={[1620, 260]} metin="SWEET POTATO" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "cooking")} capa={[1000, 680]} konum={[1580, 850]} metin="COOKING MATTERS" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "Small meal tests")} bitis={K(0, "soften") - 0.2} metin="SMALL MEAL TESTS" x={960} y={75} boyut={30} hiza="orta" renk={RENK.altin} font="inter" aralik={5} />
      {t < gec + 0.4 && (
        <div style={{ opacity: Math.max(0, Math.min(1, (gec + 0.4 - t) / 0.4)) }}>
          <AdimAkisi t={t} x={960} y={150} boyut={28} numarali={false} adimlar={[
            { bas: K(0, "protein"), metin: "PROTEIN", renk: RENK.yesil },
            { bas: K(0, "salad"), metin: "SALAD", renk: RENK.yesil },
            { bas: K(0, "toppings"), metin: "TOPPINGS", renk: RENK.altin },
            { bas: K(0, "cooling"), metin: "COOLING + VINEGAR", renk: RENK.lacivert },
          ]} />
        </div>
      )}
      <Baslik t={t} bas={K(0, "soften")} bitis={gec} metin="CAN SOFTEN THE RISE" x={960} y={70} boyut={66} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "not automatically")} metin="NOT AUTOMATICALLY BETTER" x={960} y={100} boyut={82} hiza="orta" renk={RENK.lacivert} />
    </>
  );
};

export default S55;
