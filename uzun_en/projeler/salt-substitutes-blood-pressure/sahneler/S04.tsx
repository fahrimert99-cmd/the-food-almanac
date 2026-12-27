// Sahne 4 — kanal tanıtımı, "öteki tuzlukta ne var?"
import React from "react";
import { Baslik, Etiket, Kamera, MARKA, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S04: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const bit1 = c[1].bas - 0.2, bit2 = c[2].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/04" pencere={kameraYolu(t, s.sure, [10, 6, 1900], [60, 24, 1820])}>
        <Etiket t={t} bas={K(1, "inside")} capa={[870, 500]} konum={[760, 80]} metin="THE OTHER SHAKER" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "Food Almanac") - 0.3} bitis={bit1} metin={MARKA.filigran} x={70} y={500} boyut={28} renk={RENK.altin} font="inter" aralik={4} />
      <Baslik t={t} bas={K(1, "what is actually")} bitis={bit2} metin="WHAT'S" x={70} y={430} boyut={110} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(1, "inside")} bitis={bit2} metin="INSIDE?" x={70} y={555} boyut={110} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(2, "pours")} metin="SAME" x={70} y={300} boyut={96} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(2, "same way")} metin="POUR," x={70} y={405} boyut={96} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(2, "contents")} metin="DIFFERENT" x={70} y={590} boyut={72} renk={RENK.mercan} />
      <Baslik t={t} bas={K(2, "differ")} metin="CONTENTS" x={70} y={685} boyut={72} renk={RENK.mercan} />
    </>
  );
};

export default S04;
