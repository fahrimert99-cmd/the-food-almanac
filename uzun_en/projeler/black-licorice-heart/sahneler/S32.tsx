// Sahne 32 — sırada: aynı bileşiği sessizce veren günlük içecek.
import React from "react";
import { Baslik, BaslikBlok, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S32: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t0 = K(0, "cup after cup");
  return (
    <>
      <Kamera gorsel="tam/32" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [80, 60, 1760])}>
        <Etiket t={t} bas={K(0, "same compound")} capa={[1270, 830]} konum={[1610, 850]} metin="SAME COMPOUND" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "Coming up")} metin="COMING UP" x={1850} y={170} boyut={32} hiza="sag" renk={RENK.altin} font="inter" aralik={8} />
      <BaslikBlok t={t} bas={K(0, "everyday drink")} satirlar={["ONE EVERYDAY", "DRINK"]} x={1850} y={270} boyut={100} hiza="sag" />
      {/* art arda fincanlar */}
      {[0, 1, 2].map((i) => {
        const [sc, al] = pop(t, t0 + i * 0.34, 0.45);
        return (
          <svg key={i} width={130} height={110} viewBox="0 0 130 110" style={{ position: "absolute", left: 1420 + i * 145, top: 490,
            opacity: al, transform: `scale(${sc})` }}>
            <path d="M15 30 H95 C95 75 80 95 55 95 C30 95 15 75 15 30 Z" fill={RENK.altin} stroke={RENK.lacivert} strokeWidth={6} />
            <path d="M94 40 C125 36 122 72 87 70" fill="none" stroke={RENK.lacivert} strokeWidth={6} />
            <path d="M40 22 q-8 -8 0 -18 M65 22 q-8 -8 0 -18" fill="none" stroke={RENK.lacivert} strokeWidth={4} strokeLinecap="round" />
          </svg>
        );
      })}
    </>
  );
};

export default S32;
