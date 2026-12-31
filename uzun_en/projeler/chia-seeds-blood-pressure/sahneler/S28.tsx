// Sahne 28 — olası neden: jel kıvamı sindirimi yavaşlatabilir.
import React from "react";
import { Baslik, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S28: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/28" pencere={kameraYolu(t, s.sure, [90, 40, 1760], [30, 14, 1860])}>
        <Etiket t={t} bas={K(0, "gel")} capa={[560, 720]} konum={[200, 640]} metin="CHIA GEL" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "starch")} capa={[1400, 680]} konum={[1660, 900]} metin="STARCH" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "likely reason")} metin="LIKELY REASON:" x={76} y={190} boyut={70} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "gel")} metin="THE GEL" x={76} y={290} boyut={96} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "may slow")} metin="MAY SLOW" x={1470} y={190} boyut={72} renk={RENK.altin} />
      <Liste t={t} x={1470} y={260} aralik={94} boyut={32} isaret="nokta" genislik={430} ogeler={[
        { bas: K(1, "starch"), metin: "starch digestion", renk: RENK.altin },
        { bas: K(1, "sugar"), metin: "sugar absorption", renk: RENK.altin },
      ]} />
    </>
  );
};

export default S28;
