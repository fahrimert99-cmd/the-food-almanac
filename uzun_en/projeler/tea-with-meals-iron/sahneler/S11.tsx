// Sahne 11 — Hallberg ve Rossander'in test öğünü: aynı kişi, farklı içecek.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S11: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const bit1 = s.cumleler[1].bas - 0.1;
  const bit2 = s.cumleler[2].bas - 0.1;
  return (
    <>
      <Kamera gorsel="tam/11" pencere={kameraYolu(t, s.sure, [60, 40, 1800], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "hamburger")} bitis={bit1} capa={[900, 430]} konum={[880, 210]} metin="HAMBURGER" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "string beans")} bitis={bit1} capa={[700, 740]} konum={[300, 880]} metin="STRING BEANS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "mashed")} bitis={bit1} capa={[1220, 590]} konum={[1520, 300]} metin="MASHED POTATOES" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "water")} capa={[320, 460]} konum={[570, 325]} metin="WATER" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(1, "another drink")} capa={[1615, 600]} konum={[1500, 300]} metin="ANOTHER DRINK" renk={RENK.mercan} />
      </Kamera>
      <div style={{ opacity: eout(ilerle(t, K(0, "Hallberg"), 0.5)) * sol(t, bit1) }}>
        <div style={{ position: "absolute", left: 960, top: 100, transform: "translate(-50%, -50%)", whiteSpace: "nowrap" }}><Hap metin="HALLBERG & ROSSANDER" renk={RENK.lacivert} /></div>
      </div>
      <Baslik t={t} bas={K(2, "own comparison") - 0.2} metin="OWN COMPARISON" x={960} y={170} boyut={104} hiza="orta" renk={RENK.koyuYesil} />
      <Not t={t} bas={K(2, "every person")} metin="same person, different drinks" x={960} y={240} hiza="orta" genislik={800} boyut={34} />
    </>
  );
};

export default S11;
