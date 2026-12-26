import React from "react";
import { Baslik, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol, Hap } from "../kutuphane";

// Konumlu ve zamanlı hap (x,y = merkez)
const ZamanliHap: React.FC<{ t: number; bas: number; metin: string; x: number; y: number }> = ({ t, bas, metin, x, y }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
      <Hap metin={metin} renk={RENK.lacivert} boyut={30} />
    </div>
  );
};

// Temkinli yorum + Japon fincanı ile büyük Amerikan kupası farkı
const fincan = (x: number, w: number, h: number, renk: string) => (
  <g transform={`translate(${x} 0)`} stroke={RENK.murekkep} strokeWidth={6} fill="#FCF8EC" strokeLinejoin="round">
    <path d={`M ${w / 2} ${-h * 0.8} q ${w * 0.34} 0 ${w * 0.3} ${h * 0.25} q ${-w * 0.04} ${h * 0.24} ${-w * 0.34} ${h * 0.22}`} fill="none" />
    <path d={`M ${-w / 2} ${-h} H ${w / 2} V -24 Q ${w / 2} 0 ${w / 2 - 24} 0 H ${-w / 2 + 24} Q ${-w / 2} 0 ${-w / 2} -24 Z`} />
    <rect x={-w / 2 + 9} y={-h + 9} width={w - 18} height={16} fill={renk} stroke="none" />
  </g>
);

const S40: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gec = K(2, "Keep in mind") - 0.3;
  const tJ = K(2, "Japanese cup"), tA = K(2, "large American mug"), tFark = K(2, "not match");
  const [sJ, aJ] = pop(t, tJ, 0.5);
  const [sA, aA] = pop(t, tA, 0.5);
  const aF = eout(ilerle(t, tFark, 0.4));
  const yazi = { fontFamily: INTER, fontWeight: 800, fontSize: 28, fill: RENK.lacivert } as const;
  return (
    <>
      <Kamera gorsel="tam/40" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 50, 1800])} />
      <div style={{ opacity: sol(t, gec) }}>
        <ZamanliHap t={t} bas={K(0, "senior researcher")} metin="SENIOR RESEARCHER" x={620} y={120} />
      </div>
      <Baslik renk={RENK.lacivert} t={t} bas={K(0, "may support")} bitis={gec} metin="MAY SUPPORT AVOIDING" x={620} y={225} boyut={72} hiza="orta" />
      <Baslik t={t} bas={K(0, "too much coffee")} bitis={gec} metin="TOO MUCH COFFEE" x={620} y={315} boyut={88} hiza="orta" renk={RENK.koyuYesil} />
      <div style={{ opacity: sol(t, K(1, "reasonable") - 0.2) }}>
        <ZamanliHap t={t} bas={K(0, "severely high")} metin="IF PRESSURE IS SEVERELY HIGH" x={620} y={420} />
      </div>
      <div style={{ opacity: sol(t, gec) }}>
        <ZamanliHap t={t} bas={K(1, "reasonable")} metin="REASONABLE, CAUTIOUS READING" x={620} y={420} />
      </div>
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <g transform="translate(0 320)">
          <g opacity={aJ} transform={`translate(360 0) scale(${sJ}) translate(-360 0)`}>
            {fincan(360, 110, 100, "#8A5A30")}
            <text x={360} y={48} textAnchor="middle" style={yazi}>JAPANESE CUP</text>
          </g>
          <text x={590} y={-50} textAnchor="middle" opacity={aF} style={{ ...yazi, fontSize: 110, fill: RENK.mercan }}>≠</text>
          <g opacity={aA} transform={`translate(840 0) scale(${sA}) translate(-840 0)`}>
            {fincan(840, 180, 210, "#5A3520")}
            <text x={840} y={48} textAnchor="middle" style={yazi}>LARGE AMERICAN MUG</text>
          </g>
        </g>
      </svg>
    </>
  );
};

export default S40;
