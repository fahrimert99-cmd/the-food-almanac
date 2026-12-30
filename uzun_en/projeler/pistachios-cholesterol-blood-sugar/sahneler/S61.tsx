// Sahne 61: özet — LDL düşebilir, etki mütevazı
import React from "react";
import { Baslik, Etiket, Kamera, Liste, Panel, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S61: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/61" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1810])}>
        <Etiket t={t} bas={0.2} capa={[640, 420]} konum={[330, 190]} metin="PISTACHIOS" renk={RENK.yesil} boyut={32} />
        <Etiket t={t} bas={K(0, "LDL")} capa={[1270, 640]} konum={[1020, 885]} metin="LDL CHOLESTEROL" renk={RENK.mercan} boyut={32} />
      </Kamera>
      <Panel a={eout(ilerle(t, K(0, "lower") - 0.3, 0.6))} genislik={580} />
      <Baslik t={t} bas={K(0, "lower")} metin="CAN LOWER" x={1860} y={180} boyut={84} renk={RENK.lacivert} hiza="sag" />
      <Baslik t={t} bas={K(0, "LDL")} metin="LDL" x={1860} y={285} boyut={110} renk={RENK.koyuYesil} hiza="sag" />
      <Baslik t={t} bas={K(1, "modest")} metin="MODEST EFFECT" x={1860} y={430} boyut={62} renk={RENK.altin} hiza="sag" />
      <Baslik t={t} bas={K(1, "bigger drop")} metin="THE BIGGER DROP:" x={1860} y={555} boyut={30} renk={RENK.lacivert} hiza="sag" font="inter" />
      <Liste t={t} x={1470} y={600} aralik={84} boyut={32} isaret="nokta" genislik={420} ogeler={[
        { bas: K(1, "large portion"), metin: "LARGE PORTION", renk: RENK.altin },
        { bas: K(1, "small, controlled"), metin: "SMALL STUDY", renk: RENK.altin },
        { bas: K(1, "controlled"), metin: "CONTROLLED", renk: RENK.altin },
      ]} />
    </>
  );
};

export default S61;
