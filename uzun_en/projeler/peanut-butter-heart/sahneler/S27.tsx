// Sahne 27 — tüm diyet değişti: doymuş yağ azaldı, yerine koyma.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S27: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tDeg = K(3, "replacing fats");
  const [sc, al] = pop(t, K(3, "single magic food"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/27" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])}>
        <Etiket t={t} bas={K(1, "saturated fat")} bitis={tDeg} capa={[700, 420]} konum={[300, 290]} metin="SATURATED FAT ↓" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "went down")} bitis={tDeg} capa={[1280, 400]} konum={[1620, 290]} metin="LESS OF IT" renk={RENK.mercan} />
        <Etiket t={t} bas={K(2, "two spoonfuls")} capa={[880, 680]} konum={[320, 700]} metin="NOT JUST ADDED" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(1, "whole diet")} bitis={tDeg - 0.2} metin="THE WHOLE DIET CHANGED" x={960} y={88} boyut={72}
        hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={tDeg} metin="REPLACING FATS" x={960} y={88} boyut={84} hiza="orta" renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 1600, top: 760, transform: `translate(-50%, 0) scale(${sc})`, opacity: al }}>
        <Hap metin="NOT ONE MAGIC FOOD" renk={RENK.koyuYesil} boyut={30} />
      </div>
    </>
  );
};

export default S27;
