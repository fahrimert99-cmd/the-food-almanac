// Sahne 41: ağırlık da önemli — küçük tava ya da ikinci sap.
import React from "react";
import { BaslikBlok, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S41: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSec = K(1, "choose");
  return (
    <>
      <Kamera gorsel="tam/41" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 10, 1860])}>
        <Etiket t={t} bas={K(1, "heavy to lift")} bitis={tSec - 0.2} capa={[950, 760]} konum={[1550, 900]} metin="HEAVY WHEN FULL" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "wrists")} bitis={tSec - 0.2} capa={[450, 200]} konum={[330, 520]} metin="SORE WRISTS OR SHOULDERS?" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "smaller pan")} capa={[620, 700]} konum={[300, 900]} metin="SMALLER PAN" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "second handle")} capa={[1385, 395]} konum={[1660, 620]} metin="SECOND HANDLE" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "Weight")} satirlar={["WEIGHT", "MATTERS"]} x={800} y={90} boyut={80} hiza="orta" />
    </>
  );
};

export default S41;
