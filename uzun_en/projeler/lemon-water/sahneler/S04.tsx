// Sahne 4: kanal tanıtımı, bardakta ne var: çoğu su; biraz tat, C vitamini, sitrik asit.
import React from "react";
import { Baslik, BaslikBlok, Etiket, Kamera, Liste, MARKA, Not, Panel, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S04: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tMost = K(2, "Mostly"), tEk = c[3].bas;
  return (
    <>
      <Kamera gorsel="tam/04" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 50, 1800])}>
        <Etiket t={t} bas={K(2, "water")} capa={[790, 560]} konum={[930, 250]} metin="WATER" renk={RENK.yesil} />
        <Etiket t={t} bas={K(3, "lemon taste")} capa={[505, 640]} konum={[330, 190]} metin="SOUR TASTE" renk={RENK.altin} />
      </Kamera>
      <Panel a={1} genislik={860} />
      <Baslik t={t} bas={K(0, "The Food")} bitis={c[1].bas - 0.1} metin={MARKA.ad.toUpperCase()} x={1490} y={470} boyut={72} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "what is actually")} bitis={tMost - 0.1} metin="IN THE GLASS" x={1490} y={470} boyut={96} hiza="orta" renk={RENK.lacivert} />
      <BaslikBlok t={t} bas={tMost} satirlar={s.meta.baslik!.satirlar} x={1490} y={220} boyut={130} hiza="orta" />
      <Not t={t} bas={tEk} metin="THE JUICE ADDS" x={1270} y={500} boyut={30} renk={RENK.altin} agirlik={800} />
      <Liste t={t} x={1270} y={560} aralik={104} boyut={40} genislik={600} isaret="nokta" ogeler={[
        { bas: K(3, "little flavor"), metin: "A little flavor", renk: RENK.altin },
        { bas: K(3, "little vitamin"), metin: "A little vitamin C", renk: RENK.yesil },
        { bas: K(3, "citric acid"), metin: "Citric acid", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S04;
