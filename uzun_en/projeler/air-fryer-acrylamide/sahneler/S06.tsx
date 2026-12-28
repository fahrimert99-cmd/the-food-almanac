// Sahne 6 — ısıtıcı + fan: sıcak hava dolaşır, yüzey kurur, kızarır.
import React from "react";
import { AdimAkisi, BaslikBlok, Etiket, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

// sepetin çevresinde dolaşan hava okları (görsel koordinatı)
const YOLLAR = [
  "M 540 350 C 780 340, 960 430, 930 600 C 915 700, 840 740, 760 750",
  "M 500 350 C 330 350, 250 440, 270 570 C 285 660, 330 700, 400 720",
  "M 600 380 C 760 400, 850 440, 860 520",
];

const S06: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tHava = K(0, "very hot air");
  const a = eout(ilerle(t, tHava, 0.6));
  return (
    <>
      <Kamera gorsel="tam/06" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 24, 1810])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: a }}>
          {YOLLAR.map((d, i) => (
            <g key={i}>
              <path d={d} fill="none" stroke="#fff" strokeWidth={16} strokeLinecap="round" opacity={0.7} />
              <path d={d} fill="none" stroke={RENK.mercan} strokeWidth={9} strokeLinecap="round" strokeDasharray="34 26"
                strokeDashoffset={-(t - tHava) * 130} />
            </g>
          ))}
        </svg>
        <Etiket t={t} bas={K(0, "heating element")} capa={[525, 185]} konum={[1180, 140]} metin="HEATING ELEMENT" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "a fan")} capa={[585, 298]} konum={[1090, 280]} metin="FAN" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={tHava} satirlar={["HOT", "MOVING AIR"]} x={1460} y={480} boyut={124} hiza="orta" />
      <AdimAkisi t={t} x={1450} y={790} boyut={30} numarali={false} adimlar={[
        { bas: K(1, "dries"), metin: "DRY SURFACE", renk: RENK.lacivert },
        { bas: K(1, "crisp"), metin: "CRISP", renk: RENK.altin },
        { bas: K(1, "brown"), metin: "BROWN", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S06;
