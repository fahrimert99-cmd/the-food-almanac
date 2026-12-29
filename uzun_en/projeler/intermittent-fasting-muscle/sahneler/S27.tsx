// Sahne 27 — oruç günü: öğlen tek öğün (≤600 kcal); bazıları ek protein ya da lösin.
import React from "react";
import { Baslik, Etiket, Kamera, Liste, RENK, SP, VurguRozet, kameraYolu, kelimeZamani } from "../kutuphane";

const S27: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const cikis = c[1].bas - 0.25;
  return (
    <>
      <Kamera gorsel="tam/27" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])}>
        <Etiket t={t} bas={K(0, "one meal")} bitis={cikis} capa={[640, 640]} konum={[320, 800]} metin="ONE MEAL" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "midday")} bitis={cikis} capa={[1500, 530]} konum={[1620, 270]} metin="AROUND MIDDAY" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "comparison drink")} capa={[1130, 400]} konum={[1560, 270]} metin="COMPARISON DRINK" renk={RENK.lacivert} />
      </Kamera>
      <Baslik t={t} bas={K(0, "fasting days")} metin="FASTING DAYS" x={70} y={190} boyut={88} renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(0, "600")} bitis={cikis} vurgu="≤600" not="calories, one meal" x={290} y={300} />
      <Liste t={t} x={80} y={320} aralik={100} boyut={36} isaret="nokta" genislik={540} ogeler={[
        { bas: K(1, "extra protein"), metin: "EXTRA PROTEIN" },
        { bas: K(1, "leucine"), metin: "LEUCINE", renk: RENK.altin },
        { bas: K(1, "comparison drink"), metin: "COMPARISON DRINK", renk: RENK.lacivert },
      ]} />
    </>
  );
};

export default S27;
