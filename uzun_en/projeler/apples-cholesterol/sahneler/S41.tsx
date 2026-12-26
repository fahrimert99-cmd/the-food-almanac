// Sahne 41 — 1. alışkanlık: berrak su yerine bütün elma.
import React from "react";
import { BaslikBlok, Etiket, Hap, Ikon, Kamera, Not, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S41: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(3, "don't assume"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/41" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])}>
        <Etiket t={t} bas={K(1, "whole apple")} capa={[470, 500]} konum={[300, 220]} metin="WHOLE APPLE" renk={RENK.yesil} />
      </Kamera>
      <Ikon t={t} bas={K(0, "One")} ad="onay" x={1150} y={230} boyut={100} zemin={RENK.koyuYesil} />
      <BaslikBlok t={t} bas={K(1, "Choose")} satirlar={s.meta.baslik!.satirlar} x={1230} y={230} boyut={104} renkler={[RENK.koyuYesil]} />
      <Not t={t} bas={K(1, "over clear")} metin="over clear juice" x={1234} y={305} boyut={40} agirlik={800} />
      <VurguRozet t={t} bas={K(2, "two a day")} vurgu="2 A DAY" not="used in the trial" x={1240} y={450} genislik={340} boyut={80} renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(2, "one is")} vurgu="1 A DAY" not="a reasonable start" x={1640} y={450} genislik={340} boyut={80} />
      <Not t={t} bas={K(3, "less fiber")} metin="Smaller amount, less fiber" x={1440} y={680} boyut={36} hiza="orta" genislik={800} agirlik={800} />
      <div style={{ position: "absolute", left: 1440, top: 790, opacity: al, transform: `translate(-50%, -50%) scale(${sc})` }}>
        <Hap metin="DON'T ASSUME THE SAME RESULT" renk={RENK.mercan} boyut={28} />
      </div>
    </>
  );
};

export default S41;
