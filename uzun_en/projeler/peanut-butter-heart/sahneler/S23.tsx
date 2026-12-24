// Sahne 23 — kohortlar yalnızca izler; kolesterol için deney gerekir; sırada vücut ağırlığı.
import React from "react";
import { AdimAkisi, Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S23: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tDeney = K(1, "we need trials"), cikis = c[2].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/23" pencere={kameraYolu(t, s.sure, [20, 10, 1880], [70, 50, 1760])}>
        <Etiket t={t} bas={K(1, "peanut butter")} bitis={K(1, "assigned") - 0.2} capa={[345, 640]} konum={[380, 870]} metin="PEANUT BUTTER" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "assigned")} bitis={cikis} capa={[1130, 590]} konum={[1130, 870]} metin="ASSIGNED FOOD" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "cohort studies")} bitis={tDeney - 0.2} metin="COHORT STUDIES:" x={960} y={320} boyut={70} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "only watch")} bitis={tDeney - 0.2} metin="ONLY WATCH" x={960} y={415} boyut={100} hiza="orta" renk={RENK.mercan} />
      <Baslik t={t} bas={tDeney} bitis={cikis} metin="WE NEED TRIALS" x={960} y={385} boyut={118} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={c[2].bas} metin="UP NEXT" x={960} y={330} boyut={104} hiza="orta" renk={RENK.koyuYesil} />
        <AdimAkisi t={t} x={960} y={425} boyut={36} numarali={false} adimlar={[
          { bas: K(2, "next"), metin: "CHOLESTEROL TRIALS", renk: RENK.yesil },
          { bas: K(2, "body weight"), metin: "BODY WEIGHT SURPRISE", renk: RENK.altin },
        ]} />
    </>
  );
};

export default S23;
