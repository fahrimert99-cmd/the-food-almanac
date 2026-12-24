// Sahne 4 — kanal adı, sonra kaşığın içinde ne var.
import React from "react";
import { BaslikBlok, Etiket, Kamera, MARKA, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S04: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const ad = MARKA.ad.toUpperCase().split(" ");
  return (
    <>
      <Kamera gorsel="tam/04" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [90, 40, 1760])}>
        <Etiket t={t} bas={K(1, "spoonful")} capa={[830, 380]} konum={[340, 520]} metin="ONE SPOONFUL" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "The Food")} bitis={K(1, "Let's")} satirlar={[ad.slice(0, -1).join(" "), ad[ad.length - 1]]} x={90} y={420} boyut={96} />
      <BaslikBlok t={t} bas={K(1, "what is")} adim={K(1, "inside") - K(1, "what is")} satirlar={["WHAT'S", "INSIDE?"]} x={1840} y={590} boyut={110} hiza="sag" />
    </>
  );
};

export default S04;
