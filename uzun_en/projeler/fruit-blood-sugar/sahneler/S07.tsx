// Sahne 7 — elma ve hücre büyüteci: su, lif, bitki hücreleri, çiğneme.
import React from "react";
import { BaslikBlok, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S07: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/07" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1800])}>
        <Etiket t={t} bas={K(1, "water")} capa={[340, 520]} konum={[190, 120]} metin="WATER" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(1, "fiber")} capa={[800, 720]} konum={[1420, 620]} metin="FIBER" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "plant cells")} capa={[1120, 330]} konum={[1520, 420]} metin="PLANT CELLS" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "chew through")} capa={[720, 790]} konum={[1300, 880]} metin="YOU CHEW IT" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "not a spoonful")} satirlar={s.meta.baslik?.satirlar ?? []} x={1540} y={170} boyut={110} hiza="orta" />
    </>
  );
};

export default S07;
