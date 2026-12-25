// Sahne 41 — çorba, yumurta, tam tahıl; sonra rafine tahıl akışı.
import React from "react";
import { AdimAkisi, Etiket, Kamera, Parcaciklar, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S41: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const son = K(1, "Refining") - 0.6;
  return (
    <>
      <Kamera gorsel="tam/41" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 40, 1790])}>
        <Etiket t={t} bas={K(0, "Black beans")} bitis={son} capa={[540, 470]} konum={[500, 220]} metin="BLACK BEAN SOUP" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(0, "spinach")} bitis={son} capa={[1100, 590]} konum={[960, 290]} metin="SPINACH + EGGS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "whole grain")} bitis={son} capa={[1460, 540]} konum={[1310, 190]} metin="WHOLE GRAIN, NOT WHITE" renk={RENK.altin} />
        <Parcaciklar t={t} bas={K(1, "strips")} kaynak={[1470, 520]} hedef={[1800, 480]} adet={24} aralik={0.09} yayilma={180} kavis={-90} boyut={9} renk={RENK.altin} />
      </Kamera>
      <AdimAkisi t={t} x={860} y={180} boyut={36} numarali={false} adimlar={[
        { bas: K(1, "Refining"), metin: "REFINING GRAINS", renk: RENK.mercan },
        { bas: K(1, "magnesium"), metin: "MUCH LESS MAGNESIUM", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S41;
