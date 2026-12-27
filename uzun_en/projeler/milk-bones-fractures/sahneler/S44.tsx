// Sahne 44 — öğünle, bölerek ya da laktozsuz süt.
import React from "react";
import { AdimAkisi, Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S44: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const son = s.cumleler[1].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/44" pencere={kameraYolu(t, s.sure, [20, 10, 1880], [80, 50, 1760])}>
        <Etiket t={t} bas={K(0, "with a meal")} bitis={son} capa={[640, 700]} konum={[280, 870]} metin="WITH A MEAL" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "smaller amounts")} bitis={son} capa={[1420, 450]} konum={[1680, 760]} metin="SMALLER AMOUNTS" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "lactose-free")} capa={[1420, 420]} konum={[1640, 760]} metin="LACTOSE-FREE MILK" renk={RENK.yesil} />
      </Kamera>
      <AdimAkisi t={t} x={720} y={160} numarali={false} adimlar={[
        { bas: K(0, "spread"), metin: "SPREAD THROUGH THE DAY", renk: RENK.altin },
      ].map((a) => ({ ...a, bas: t < son ? a.bas : 1e9 }))} />
      <Baslik t={t} bas={K(1, "just as nourishing")} metin="JUST AS NOURISHING" x={720} y={150} boyut={84} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S44;
