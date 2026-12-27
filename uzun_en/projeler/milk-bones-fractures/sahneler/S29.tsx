// Sahne 29 — boşluğu doldurma açıklaması: şematik düzey çubukları (sayısız, ILLUSTRATIVE).
import React from "react";
import { Baslik, Ikon, INTER, Kamera, RENK, SP, einout, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S29: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tDusuk = K(1, "started low"), tDol = K(2, "brought them near"), tTest = K(3, "no study");
  const p = einout(ilerle(t, tDol, 1.6));
  const aG = eout(ilerle(t, K(1, "These residents"), 0.5));
  const aH = eout(ilerle(t, K(2, "recommended"), 0.4));
  const tabanY = 735, hedefY = 370;
  const cubuklar = [
    { ad: "CALCIUM", x: 1260, bas: K(1, "calcium") },
    { ad: "PROTEIN", x: 1600, bas: K(1, "protein") },
  ];
  const [sc, al] = pop(t, tTest, 0.5);
  return (
    <>
      <Kamera gorsel="tam/29" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])} />
      <Baslik t={t} bas={K(0, "filled a gap")} metin="FILL THE GAP" x={1420} y={190} boyut={108} hiza="orta" renk={RENK.koyuYesil} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <g opacity={aG}>
          <line x1={1100} x2={1760} y1={tabanY} y2={tabanY} stroke={RENK.murekkep} strokeWidth={4} />
          {cubuklar.map((c) => {
            const d = eout(ilerle(t, c.bas, 0.7));
            const h = d * (170 + p * 190);
            return (
              <g key={c.ad}>
                <rect x={c.x - 80} y={tabanY - h} width={160} height={h} rx={10} fill={p > 0.5 ? RENK.yesil : RENK.altin} />
                <text x={c.x} y={tabanY + 50} textAnchor="middle" style={{ fontFamily: INTER, fontWeight: 800, fontSize: 32, fill: RENK.lacivert }}>{c.ad}</text>
              </g>
            );
          })}
        </g>
        <g opacity={aH}>
          <line x1={1100} x2={1760} y1={hedefY} y2={hedefY} stroke={RENK.lacivert} strokeWidth={4} strokeDasharray="16 10" />
          <text x={1430} y={hedefY - 18} textAnchor="middle" style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, fill: RENK.lacivert }}>RECOMMENDED AMOUNTS</text>
        </g>
        <text x={1760} y={830} textAnchor="end" opacity={aG} style={{ fontFamily: INTER, fontWeight: 700, fontSize: 22, letterSpacing: 3, fill: RENK.gri }}>ILLUSTRATIVE</text>
        <text x={1100} y={830} opacity={eout(ilerle(t, tDusuk, 0.4)) * (1 - p)} style={{ fontFamily: INTER, fontWeight: 800, fontSize: 26, fill: RENK.mercan }}>STARTED LOW</text>
      </svg>
      <div style={{ position: "absolute", left: 1430, top: 862, transform: `translate(-50%,0) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
        background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "16px 34px 16px 90px", fontFamily: INTER, fontWeight: 800, fontSize: 30 }}>
        NOT TESTED HEAD TO HEAD
      </div>
      <Ikon t={t} bas={tTest} ad="soru" x={1188} y={896} boyut={76} zemin={RENK.altin} />
    </>
  );
};

export default S29;
