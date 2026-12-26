// Sahne 2 — "pek fark etmeyebilir": mesele kim olduğun ve ne zaman içtiğin.
import React from "react";
import { Baslik, Ikon, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S02: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tCatch = K(1, "The catch"), tKim = K(1, "who you are"), tNe = K(1, "when you drink it");
  const halka = eout(ilerle(t, tNe, 0.8));
  return (
    <>
      <Kamera gorsel="tam/02" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 45, 1800])}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <circle cx={1312} cy={605} r={232} fill="none" stroke={RENK.altin} strokeWidth={9} strokeLinecap="round"
            pathLength={1} strokeDasharray={`${halka} 1`} opacity={halka > 0 ? 1 : 0} transform="rotate(-90 1312 605)" />
        </svg>
      </Kamera>
      <Baslik t={t} bas={K(0, "for many people")} bitis={tCatch - 0.2} metin="FOR MANY PEOPLE," x={600} y={130} boyut={64} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "barely matters")} bitis={tCatch - 0.2} metin="IT BARELY MATTERS" x={600} y={220} boyut={88} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={tCatch} metin="THE CATCH:" x={960} y={62} boyut={46} hiza="orta" renk={RENK.altin} />
      <Baslik t={t} bas={tKim} metin="WHO YOU ARE" x={560} y={150} boyut={80} hiza="orta" renk={RENK.lacivert} />
      <Ikon t={t} bas={K(1, "and")} ad="ok" x={945} y={150} boyut={64} zemin={RENK.altin} />
      <Baslik t={t} bas={tNe} metin="WHEN YOU DRINK IT" x={1340} y={150} boyut={80} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S02;
