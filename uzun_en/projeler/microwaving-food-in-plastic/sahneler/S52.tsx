// Sahne 52 — ağır cam yerine küçük kaplar.
import React from "react";
import { Baslik, Etiket, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S52: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const tSec = K(0, "choose");
  return (
    <>
      <Kamera gorsel="tam/52" pencere={kameraYolu(t, s.sure, [20, 12, 1870], [90, 55, 1760])}>
        <Etiket t={t} bas={K(0, "small ceramic")} capa={[560, 700]} konum={[330, 560]} metin="SMALL CERAMIC" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "glass dish")} capa={[810, 330]} konum={[380, 300]} metin="OR GLASS" renk={RENK.koyuYesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "heavy glass")} bitis={tSec - 0.2} metin="HEAVY GLASS?" x={960} y={105} boyut={90} hiza="orta" renk={RENK.lacivert} />
      <Not t={t} bas={K(0, "hard to lift")} bitis={tSec - 0.2} metin="Hard to lift or grip" x={960} y={162} boyut={38} hiza="orta" genislik={800} />
      <Baslik t={t} bas={tSec} metin="ONE DISH PER PORTION" x={960} y={130} boyut={88} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={c[1].bas} metin="SAFETY IN YOUR HANDS" x={960} y={920} boyut={64} hiza="orta" renk={RENK.lacivert} />
    </>
  );
};

export default S52;
