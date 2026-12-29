// Sahne 37 — denemeler çoğunlukla suyu inceledi; meyve ise lif ve daha az şeker sunar.
import React from "react";
import { Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S37: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const son = K(2, "What");
  return (
    <Kamera gorsel="tam/37" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1810])}>
      <Etiket t={t} bas={K(0, "juice")} capa={[1480, 340]} konum={[1090, 140]} renk={RENK.altin} metin="TRIALS: MOSTLY JUICE" bitis={son} />
      <Etiket t={t} bas={K(1, "promise")} capa={[460, 420]} konum={[800, 260]} renk={RENK.altin} metin="FRUIT: NOT PROVEN" bitis={son} />
      <Etiket t={t} bas={K(2, "fiber")} capa={[1000, 580]} konum={[880, 200]} renk={RENK.altin} metin="FIBER" />
      <Etiket t={t} bas={K(2, "far less sugar")} capa={[1100, 600]} konum={[1090, 320]} renk={RENK.altin} metin="FAR LESS SUGAR" />
    </Kamera>
  );
};

export default S37;
