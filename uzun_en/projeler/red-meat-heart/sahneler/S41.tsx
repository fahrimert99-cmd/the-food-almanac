// Sahne 41 — tabağın tamamına bakın: ekmek üstü, tereyağı, peynir.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S41: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tTum = K(1, "whole plate");
  const pT = eout(ilerle(t, tTum, 0.8));
  return (
    <>
      <Kamera gorsel="tam/41" pencere={kameraYolu(t, s.sure, [70, 40, 1780], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "bun toppings")} capa={[420, 500]} konum={[210, 260]} metin="TOPPINGS" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "butter")} capa={[1250, 650]} konum={[1765, 290]} metin="BUTTER" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "cheese")} capa={[880, 640]} konum={[230, 860]} metin="CHEESE" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "meat itself")} capa={[520, 660]} konum={[150, 640]} metin="THE MEAT" renk={RENK.lacivert} />
        {pT > 0 && (
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
            <rect x={258} y={172} width={1462} height={748} rx={380} fill="none" stroke={RENK.koyuYesil} strokeWidth={7}
              pathLength={1} strokeDasharray={1} strokeDashoffset={1 - pT} />
          </svg>
        )}
      </Kamera>
      <Baslik t={t} bas={tTum} metin="THE WHOLE PLATE" x={960} y={95} boyut={82} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S41;
