// Sahne 11 — büyük doz sorusu; bozuk saat kadranı temiz kadranla örtülür.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const Kadran: React.FC = () => {
  const cx = 1427, cy = 458;
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
      <g transform={`rotate(-6 ${cx} ${cy})`}>
        <ellipse cx={cx} cy={cy} rx={110} ry={124} fill="#EFEBDD" stroke="#4a4030" strokeWidth={3} />
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i * Math.PI) / 6, s = Math.sin(a), c = Math.cos(a);
          return <line key={i} x1={cx + s * 88} y1={cy - c * 100} x2={cx + s * 100} y2={cy - c * 113} stroke="#2e2820" strokeWidth={i % 3 ? 4 : 8} strokeLinecap="round" />;
        })}
        <line x1={cx} y1={cy} x2={cx - 52} y2={cy - 44} stroke="#1f1b16" strokeWidth={9} strokeLinecap="round" />
        <line x1={cx} y1={cy} x2={cx + 80} y2={cy + 14} stroke="#1f1b16" strokeWidth={6} strokeLinecap="round" />
        <circle cx={cx} cy={cy} r={11} fill="#8a7a50" stroke="#1f1b16" strokeWidth={3} />
      </g>
    </svg>
  );
};

const S11: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tDoz = K(0, "large dose"), tZam = K(0, "timed well"), tKol = K(0, "new collagen"), tDen = K(1, "small experiment"), tJel = K(1, "gelatin");
  return (
    <>
      <Kamera gorsel="tam/11" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [90, 55, 1760])}>
        <Kadran />
        <Etiket t={t} bas={tDoz} capa={[930, 520]} konum={[560, 370]} renk={RENK.altin} metin="LARGE DOSE?" />
        <Etiket t={t} bas={tZam} capa={[1545, 640]} konum={[1620, 880]} renk={RENK.altin} metin="TIMED WELL?" />
        <Etiket t={t} bas={tJel} capa={[860, 650]} konum={[800, 900]} renk={RENK.altin} metin="GELATIN" />
      </Kamera>
      <BaslikBlok t={t} bas={tKol - 0.1} satirlar={["MORE NEW", "COLLAGEN?"]} x={70} y={170} boyut={84} bitis={tDen - 0.2} />
      <BaslikBlok t={t} bas={tDen} satirlar={["A SMALL", "EXPERIMENT"]} x={70} y={170} boyut={84} />
      <Ikon t={t} bas={tKol + 0.2} ad="soru" x={680} y={210} zemin={RENK.altin} bitis={tDen - 0.2} />
    </>
  );
};

export default S11;
