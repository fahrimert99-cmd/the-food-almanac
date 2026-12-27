// Sahne 53 — 5. adım: tabağı bitkilerle doldur.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S53: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const bitis = c[2].bas - 0.15;
  return (
    <>
      <Kamera gorsel="tam/53" pencere={kameraYolu(t, s.sure, [10, 20, 1860], [50, 45, 1780])}>
        <Etiket t={t} bas={K(1, "vegetables")} capa={[420, 380]} konum={[210, 160]} metin="VEGETABLES" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "whole grains")} capa={[860, 500]} konum={[1180, 160]} metin="WHOLE GRAINS" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "meat")} capa={[1050, 710]} konum={[1330, 900]} metin="SMALLER CUT" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(1, "Fill")} satirlar={s.meta.baslik!.satirlar} x={1600} y={270} boyut={108} hiza="orta" />
      <Liste t={t} x={1400} y={500} aralik={96} boyut={42} isaret="onay" genislik={480} ogeler={[
        { bas: K(1, "vegetables"), metin: "Vegetables", bitis }, { bas: K(1, "fruit"), metin: "Fruit", bitis },
        { bas: K(1, "whole grains"), metin: "Whole grains", bitis },
      ]} />
      <Liste t={t} x={1400} y={500} aralik={96} boyut={42} isaret="nokta" genislik={480} ogeler={[
        { bas: K(2, "fiber"), metin: "More fiber" }, { bas: K(2, "less room"), metin: "Less room for meat", renk: RENK.altin },
      ]} />
    </>
  );
};

export default S53;
