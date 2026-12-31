// Terazi: büyüklük tartışmalı, kan şekeri kanıtı zayıf
import React from "react";
import { BaslikBlok, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S02: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/02" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 22, 1840])}>
        <Etiket t={t} bas={K(0, "pooled research")} capa={[600, 680]} konum={[270, 870]} metin="BLOOD PRESSURE" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "blood sugar")} capa={[1340, 560]} konum={[1660, 850]} metin="BLOOD SUGAR" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "disagrees")} satirlar={["SIZE:", "DEBATED"]} x={270} y={240} boyut={90} hiza="orta" />
      <BaslikBlok t={t} bas={K(0, "much weaker")} satirlar={["MUCH", "WEAKER"]} x={1670} y={240} boyut={90} hiza="orta" />
    </>
  );
};

export default S02;
