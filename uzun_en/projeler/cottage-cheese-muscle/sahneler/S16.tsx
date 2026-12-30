// Sahne 16 — 40 gram için porsiyon ve sodyum bedeli.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

// ölçü kabı: doluluk 0..1
const Kap: React.FC<{ x: number; dolu: number; a: number }> = ({ x, dolu, a }) => (
  <g opacity={a}>
    <rect x={x + 8} y={450 + 150 * (1 - dolu)} width={124} height={150 * dolu} fill="#EFE6CF" />
    <path d={`M${x} 440 L${x + 8} 600 L${x + 132} 600 L${x + 140} 440`} fill="none" stroke={RENK.lacivert} strokeWidth={7} strokeLinejoin="round" />
    <path d={`M${x + 140} 470 q46 12 0 78`} fill="none" stroke={RENK.lacivert} strokeWidth={7} />
  </g>
);

const S16: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tKap = K(0, "a cup"), tYarim = K(0, "half");
  const soluk = 1 - eout(ilerle(t, s.cumleler[1].bas, 0.4));
  return (
    <>
      <Kamera gorsel="tam/16" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])}>
        <Etiket t={t} bas={K(0, "cottage cheese")} bitis={5.5} capa={[370, 700]} konum={[570, 870]} metin="COTTAGE CHEESE" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "40 grams")} satirlar={s.meta.baslik!.satirlar} x={1480} y={200} boyut={130} hiza="orta" />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }} opacity={soluk}>
        <Kap x={1270} a={eout(ilerle(t, tKap, 0.4))} dolu={eout(ilerle(t, tKap, 0.7))} />
        <Kap x={1500} a={eout(ilerle(t, tYarim, 0.4))} dolu={0.5 * eout(ilerle(t, tYarim, 0.6))} />
      </svg>
      <Not t={t} bas={tKap} bitis={s.cumleler[1].bas} metin={s.meta.baslik!.not!} x={1480} y={640} hiza="orta" agirlik={800} />
      <VurguRozet t={t} bas={K(1, "1,100")} vurgu="1,100+ mg" not="SODIUM" x={1480} y={380} renk={RENK.mercan} genislik={520} />
      <Ikon t={t} bas={K(1, "right before")} ad="saat" x={1300} y={720} zemin={RENK.lacivert} />
      <Not t={t} bas={K(1, "right before")} metin="RIGHT BEFORE BED" x={1372} y={696} boyut={38} agirlik={800} />
    </>
  );
};

export default S16;
