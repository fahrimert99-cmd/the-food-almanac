// Sahne 42 — 2. alışkanlık: kabuğu bırak, akan suda ovarak yıka.
import React from "react";
import { ANTON, BaslikBlok, Etiket, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S42: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "Two"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/42" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [48, 1, 1860])}>
        <Etiket t={t} bas={K(1, "whole fruit")} capa={[850, 650]} konum={[330, 700]} metin="PART OF THE FRUIT" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "running water")} capa={[970, 390]} konum={[1420, 400]} metin="RUNNING WATER" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "rub")} capa={[1050, 610]} konum={[1610, 560]} metin="RUB AS YOU RINSE" renk={RENK.mercan} />
        <Etiket t={t} bas={K(2, "clean hands")} capa={[890, 560]} konum={[500, 520]} metin="CLEAN HANDS" renk={RENK.mercan} />
      </Kamera>
      <div style={{ position: "absolute", left: 80, top: 80, width: 100, height: 100, borderRadius: "50%", background: RENK.koyuYesil,
        color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: ANTON, fontSize: 56,
        opacity: al, transform: `scale(${sc})` }}>2</div>
      <BaslikBlok t={t} bas={K(1, "Keep")} satirlar={["KEEP THE", "SKIN ON"]} x={80} y={270} boyut={100} />
      <Not t={t} bas={K(1, "comfortably")} metin="if you can comfortably chew it" x={84} y={460} boyut={32} agirlik={800} />
    </>
  );
};

export default S42;
