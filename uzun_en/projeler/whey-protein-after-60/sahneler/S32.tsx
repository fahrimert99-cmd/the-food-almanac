// Sahne 32 — içecek yine de işe yarar: iştah, yemek pişirme, çiğneme.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S32: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/32" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        <Etiket t={t} bas={K(1, "a drink")} capa={[790, 500]} konum={[1020, 300]} metin="A DRINK" renk={RENK.yesil} boyut={30} />
        <Etiket t={t} bas={K(1, "close a gap")} capa={[820, 640]} konum={[1060, 440]} metin="CLOSES A GAP" renk={RENK.altin} boyut={30} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "still")} satirlar={["STILL", "USEFUL"]} x={70} y={190} boyut={100} />
      <Liste t={t} x={60} y={440} boyut={32} aralik={96} genislik={520} isaret="onay" ogeler={[
        { bas: K(1, "appetite"), metin: "Small appetite" },
        { bas: K(1, "cooking"), metin: "Tiring to cook" },
        { bas: K(1, "chewing"), metin: "Hard to chew" },
      ]} />
    </>
  );
};

export default S32;
