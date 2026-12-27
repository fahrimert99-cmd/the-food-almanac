// Sahne 39 — diş hekimine limonlu suyu anlat.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S39: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSoyle = K(0, "tell them"), tKisa = K(1, "quick conversation");
  return (
    <>
      <Kamera gorsel="tam/39" pencere={kameraYolu(t, s.sure, [20, 10, 1880], [110, 60, 1700])}>
        <Etiket t={t} bas={K(0, "enamel wear")} capa={[640, 330]} konum={[300, 180]} metin="ENAMEL WEAR?" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "feel different")} capa={[730, 700]} konum={[380, 885]} metin="TEETH FEEL DIFFERENT?" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "your lemon water")} capa={[1330, 290]} konum={[1640, 190]} metin="LEMON WATER" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={tSoyle} bitis={tKisa - 0.2} metin="TELL YOUR DENTIST" x={960} y={135} boyut={76} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={tKisa} metin="A QUICK CONVERSATION" x={960} y={135} boyut={68} hiza="orta" renk={RENK.lacivert} />
    </>
  );
};

export default S39;
