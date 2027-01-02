import React from "react";
import { ANTON, Baslik, Etiket, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// bozuk rakamlı kadranın üstüne temiz kadran (görsel koordinatı)
const Kadran: React.FC = () => (
  <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
    <ellipse cx={509} cy={422} rx={165} ry={181} fill="#F1EAD0" stroke="#8a7a55" strokeWidth={3} />
    {Array.from({ length: 49 }, (_, i) => {
      const a = ((135 + (270 * i) / 48) * Math.PI) / 180, k = i % 6 === 0 ? 0.76 : 0.86;
      return <line key={i} x1={509 + Math.cos(a) * 155 * k} y1={422 + Math.sin(a) * 171 * k} x2={509 + Math.cos(a) * 153}
        y2={422 + Math.sin(a) * 169} stroke="#222" strokeWidth={i % 6 === 0 ? 5 : 2} />;
    })}
    <line x1={480} y1={462} x2={577} y2={331} stroke="#1d1d1d" strokeWidth={9} strokeLinecap="round" />
    <circle cx={509} cy={422} r={17} fill="#2a2a2a" />
    <circle cx={509} cy={422} r={6} fill="#b79b55" />
  </svg>
);

const SATIRLAR = [
  { y: 360, c: 1, ad: "TOP NUMBER", tip: "SYSTOLIC", not: "while your heart beats", renk: RENK.mercan, ifade: ["top number", "systolic", "heart beats"] },
  { y: 640, c: 2, ad: "BOTTOM NUMBER", tip: "DIASTOLIC", not: "between beats", renk: RENK.koyuYesil, ifade: ["bottom number", "diastolic", "between beats"] },
];

const S09: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/09" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 40, 1800])}>
        <Kadran />
        <Etiket t={t} bas={K(0, "numbers")} capa={[650, 360]} konum={[860, 250]} renk={RENK.lacivert} metin="PRESSURE GAUGE" bitis={K(1, "top number") - 0.2} />
      </Kamera>
      <Baslik t={t} bas={K(0, "quick guide")} metin="TOP AND BOTTOM" x={1450} y={200} boyut={96} hiza="orta" renk={RENK.lacivert} />
      {SATIRLAR.map((r) => {
        const [sc, al] = pop(t, K(r.c, r.ifade[0]), 0.55);
        const a2 = eout(ilerle(t, K(r.c, r.ifade[1]), 0.5));
        const a3 = eout(ilerle(t, K(r.c, r.ifade[2]), 0.5));
        return (
          <div key={r.ad} style={{ position: "absolute", left: 1130, top: r.y - 40, width: 660, height: 240, boxSizing: "border-box",
            background: RENK.kagitAcik, border: `4px solid ${r.renk}`, borderRadius: 28, padding: "18px 34px", opacity: al,
            transform: `scale(${sc})`, boxShadow: "0 10px 26px rgba(48,40,34,0.16)" }}>
            <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 4, color: r.renk }}>{r.ad}</div>
            <div style={{ fontFamily: ANTON, fontSize: 84, lineHeight: 1.25, color: RENK.lacivert, opacity: a2,
              transform: `translateY(${(1 - a2) * 14}px)` }}>{r.tip}</div>
            <div style={{ fontFamily: INTER, fontWeight: 600, fontSize: 34, color: RENK.lacivert, opacity: a3 }}>{r.not}</div>
          </div>
        );
      })}
    </>
  );
};

export default S09;
