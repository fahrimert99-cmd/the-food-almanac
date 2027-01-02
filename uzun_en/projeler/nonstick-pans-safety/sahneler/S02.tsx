// Sahne 2 — yeni tavaya yapılan şey daha önemli.
import React from "react";
import { BaslikBlok, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S02: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/02" pencere={kameraYolu(t, s.sure, [60, 30, 1820], [20, 10, 1880])}>
        <Etiket t={t} bas={K(0, "brand new pan")} capa={[800, 420]} konum={[1160, 260]} metin="A BRAND NEW PAN" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "something you")} satirlar={["NOT JUST", "THE SCRATCH"]} x={1840} y={640} boyut={108} hiza="sag" />
    </>
  );
};

export default S02;
