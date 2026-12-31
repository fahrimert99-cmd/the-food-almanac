// Sahne 41
import React from "react";
import { Baslik, Hap, IkonYol, INTER, Kamera, Not, RENK, SP, VurguRozet, einout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// Senkron hap (ekran koordinatı, x/y = merkez)
const H: React.FC<{ t: number; bas: number; bitis?: number; x: number; y: number; metin: string; renk: string; boyut?: number }> = ({
  t, bas, bitis = 1e9, x, y, metin, renk, boyut = 30,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: a }}>
      <Hap metin={metin} renk={renk} boyut={boyut} />
    </div>
  );
};

// Temiz kadran: görseldeki anlamsız yazı ve sayıların üstünü örter
const Kadran: React.FC<{ aci: number }> = ({ aci }) => (
  <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
    <circle cx={470} cy={336} r={141} fill="#F7F5EC" stroke={RENK.murekkep} strokeWidth={3} />
    {Array.from({ length: 31 }, (_, i) => {
      const g = ((-225 + i * 9) * Math.PI) / 180, r = i % 5 === 0 ? 108 : 118;
      return <line key={i} x1={470 + r * Math.cos(g)} y1={336 + r * Math.sin(g)} x2={470 + 130 * Math.cos(g)} y2={336 + 130 * Math.sin(g)}
        stroke={RENK.murekkep} strokeWidth={i % 5 === 0 ? 5 : 2.5} />;
    })}
    <g transform={`rotate(${aci} 470 336)`}>
      <line x1={448} y1={336} x2={574} y2={336} stroke={RENK.murekkep} strokeWidth={8} strokeLinecap="round" />
    </g>
    <circle cx={470} cy={336} r={14} fill={RENK.murekkep} />
  </svg>
);

// Dört kişiden üçü
const Kisi: React.FC<{ t: number; bas: number; x: number; renk: string }> = ({ t, bas, x, renk }) => {
  const [sc, al] = pop(t, bas, 0.45);
  return (
    <svg width={90} height={120} viewBox="0 0 90 120" style={{ position: "absolute", left: x - 45, top: 632, opacity: al, transform: `scale(${sc})` }}>
      <circle cx={45} cy={28} r={24} fill={renk} />
      <path d="M8 116 V92 a37 34 0 0 1 74 0 V116 Z" fill={renk} />
    </svg>
  );
};

const S41: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  const aci = -30 - 75 * einout(ilerle(t, K(0, "about 7 points"), 1.2));
  return (
    <>
      <Kamera gorsel="tam/41" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1820])}>
        <Kadran aci={aci} />
      </Kamera>
      <Baslik t={t} bas={K(0, "low sodium")} metin={b.satirlar[0]} x={1430} y={170} boyut={96} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "blood pressure")} metin={b.satirlar[1]} x={1430} y={280} boyut={96} hiza="orta" renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(0, "7 points")} vurgu={b.vurgu!} not={b.not} x={1430} y={360} genislik={620} />
      {[0, 1, 2, 3].map((i) => (
        <Kisi key={i} t={t} bas={K(1, "three in four") + i * 0.14} x={1265 + i * 110} renk={i < 3 ? RENK.yesil : "#C9C4B8"} />
      ))}
      <Not t={t} bas={K(1, "saw a drop")} metin="About 3 in 4 saw a drop" x={1430} y={772} hiza="orta" boyut={36} agirlik={800} genislik={560} />
      <H t={t} bas={K(1, "including many")} x={1430} y={880} metin="MANY ON BP MEDICINE" renk={RENK.altin} />
    </>
  );
};

export default S41;
