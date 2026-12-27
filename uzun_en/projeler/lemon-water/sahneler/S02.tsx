// Sahne 2: detoks iddiası tutmuyor; alışkanlığın sessiz bir bedeli olabilir.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S02: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/02" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [90, 55, 1760])}>
        <Etiket t={t} bas={K(1, "cost you")} capa={[1330, 450]} konum={[1640, 300]} metin="A HIDDEN COST" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "detox")} satirlar={["DETOX", "CLAIM?"]} x={70} y={350} boyut={120} />
      <Ikon t={t} bas={K(0, "doesn't hold up")} ad="carpi" x={130} y={650} boyut={120} zemin={RENK.mercan} />
      <BaslikBlok t={t} bas={K(0, "doesn't hold up") + 0.15} satirlar={["DOESN'T", "HOLD UP"]} x={220} y={620} boyut={52}
        renkler={[RENK.mercan, RENK.mercan]} />
    </>
  );
};

export default S02;
