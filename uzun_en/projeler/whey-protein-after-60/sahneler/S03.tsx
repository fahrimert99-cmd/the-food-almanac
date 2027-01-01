import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S03: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/03" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        <Etiket t={t} bas={K(0, "scoop")} capa={[640, 680]} konum={[330, 900]} metin="WHEY SCOOP" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "By the end")} metin="BY THE END" x={1190} y={72} boyut={32} hiza="orta" renk={RENK.altin} font="inter" aralik={8} />
      <Baslik t={t} bas={K(0, "who may gain")} metin="WHO MAY GAIN MOST?" x={1190} y={155} boyut={92} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "whether")} metin="NEED A SCOOP AT ALL?" x={1190} y={262} boyut={76} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S03;
