// Sahne 48 — adil özet: tam meyve, biçim ve porsiyon, kendi ölçümün.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S48: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/48" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        <Etiket t={t} bas={K(1, "whole fruit")} capa={[520, 520]} konum={[330, 270]} metin="MOST WHOLE FRUIT FITS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "form and")} capa={[420, 780]} konum={[300, 920]} metin="FORM + PORTION" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "your own readings")} capa={[1220, 380]} konum={[1570, 280]} metin="YOUR OWN READINGS" renk={RENK.koyuYesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "fairest summary")} metin="THE FAIREST SUMMARY" x={50} y={110} boyut={76} renk={RENK.lacivert} />
    </>
  );
};

export default S48;
