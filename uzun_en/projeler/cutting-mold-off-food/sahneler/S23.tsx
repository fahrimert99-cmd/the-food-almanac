// Sahne 23 — buzdolabı: soğuk yavaşlatır ama durdurmaz; unutulan peynire dikkat.
import React from "react";
import { BaslikBlok, Etiket, Hap, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S23: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAz = K(1, "far less citrinin");
  const tUnut = K(2, "forgotten block");
  const [sc, al] = pop(t, tAz, 0.55);
  return (
    <>
      <Kamera gorsel="tam/23" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [90, 60, 1750])}>
        <Etiket t={t} bas={tUnut} capa={[900, 700]} konum={[340, 800]} metin="FORGOTTEN BLOCK" renk={RENK.mercan} />
        <Etiket t={t} bas={K(2, "careful look")} capa={[1050, 600]} konum={[1600, 640]} metin="LOOK CAREFULLY" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "slows mold")} satirlar={["COLD", "SLOWS IT"]} x={70} y={290} boyut={96} />
      <BaslikBlok t={t} bas={K(0, "doesn't stop")} satirlar={["NOT A", "STOP"]} x={1850} y={290} boyut={96} hiza="sag"
        renkler={["#CC5842", "#CC5842"]} />
      <div style={{ position: "absolute", left: 70, top: 500, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al * sol(t, 1e9) }}>
        <Hap metin="LESS CITRININ" renk={RENK.yesil} boyut={24} />
      </div>
    </>
  );
};

export default S23;
