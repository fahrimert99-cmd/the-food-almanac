// Sahne 42 — olgunlaşma: üç muz, nişasta → şeker.
import React from "react";
import { AdimAkisi, Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S42: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/42" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 22, 1840])}>
        <Etiket t={t} bas={K(1, "banana")} capa={[380, 560]} konum={[170, 420]} metin="GREEN" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "ripens")} capa={[1550, 520]} konum={[1745, 400]} metin="SPOTTED" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "Ripeness")} bitis={K(1, "starch") - 0.35} metin="RIPENESS MATTERS" x={960} y={90} boyut={84} hiza="orta" renk={RENK.lacivert} />
      <AdimAkisi t={t} x={960} y={92} boyut={40} numarali={false} adimlar={[
        { bas: K(1, "starch"), metin: "STARCH", renk: RENK.yesil },
        { bas: K(1, "sugar"), metin: "SUGAR", renk: RENK.altin },
      ]} />
    </>
  );
};

export default S42;
