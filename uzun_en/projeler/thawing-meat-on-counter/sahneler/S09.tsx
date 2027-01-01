// Sahne 9 — parmakla ortaya bastırmak yanıltır: sert merkez, ısınan dış.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S09: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/09" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [80, 60, 1760])}>
        <Etiket t={t} bas={K(0, "pressing")} bitis={K(1, "A hard") - 0.1} capa={[930, 530]} konum={[340, 470]} metin="PRESSING THE MIDDLE" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "hard center")} capa={[930, 600]} konum={[300, 500]} metin="HARD CENTER" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(1, "outside")} capa={[480, 710]} konum={[360, 900]} metin="OUTSIDE: HOW WARM?" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "fool you") - 0.15} satirlar={["IT CAN", "FOOL YOU"]} x={70} y={170} boyut={92} />
      <Ikon t={t} bas={K(1, "warm")} ad="soru" x={1640} y={800} boyut={130} zemin={RENK.mercan} />
    </>
  );
};

export default S09;
