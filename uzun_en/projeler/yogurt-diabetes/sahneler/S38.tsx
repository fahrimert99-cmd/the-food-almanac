// Sahne 38 — indeks birkaç saati izler; Yunan yoğurdu süzülür.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, Not, RENK, SP, kameraYolu, kelimeZamani, Baslik } from "../kutuphane";

const S38: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const cikis = c[1].bas - 0.2;
  const tHrs = K(0, "few hours"), tNot = K(0, "not your chance");
  return (
    <>
      <Kamera gorsel="tam/38" pencere={kameraYolu(t, s.sure, [0, 0, 1900], [40, 25, 1780])}>
        <Etiket t={t} bas={K(2, "strained")} capa={[880, 330]} konum={[1300, 430]} metin="STRAINED" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "watery whey")} capa={[720, 860]} konum={[1260, 840]} metin="WATERY WHEY" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "thicker")} capa={[720, 500]} konum={[1350, 640]} metin="THICKER · MORE PROTEIN" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={tHrs} bitis={cikis} metin="A FEW HOURS" x={1420} y={300} boyut={90} hiza="orta" renk={RENK.lacivert} />
      <Ikon t={t} bas={tHrs} bitis={cikis} ad="saat" x={1420} y={170} boyut={110} zemin={RENK.altin} />
      <Not t={t} bas={tHrs + 0.2} bitis={cikis} metin="what the index tracks: blood sugar" x={1420} y={370} hiza="orta" genislik={760} />
      <Ikon t={t} bas={tNot} bitis={cikis} ad="carpi" x={1420} y={560} boyut={110} zemin={RENK.mercan} />
      <Baslik t={t} bas={tNot} bitis={cikis} metin="NOT DIABETES RISK" x={1420} y={700} boyut={76} hiza="orta" renk={RENK.mercan} />
      <BaslikBlok t={t} bas={K(1, "Greek yogurt")} satirlar={s.meta.baslik!.satirlar} x={1420} y={140} boyut={92} hiza="orta" />
    </>
  );
};

export default S38;
