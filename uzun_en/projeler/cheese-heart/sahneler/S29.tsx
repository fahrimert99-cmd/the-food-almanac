// Sahne 29 — 2017 meta-analizi: 15 ileriye dönük çalışma; en çok vs en az peynir yiyenler.
import React from "react";
import { Baslik, INTER, Kamera, KaynakEtiketi, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S29: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const pZ = eout(ilerle(t, K(0, "followed people"), 1.4));
  const son = K(1, "It compared") - 0.1;
  const kartlar = [
    { bas: K(1, "most cheese"), ad: "ATE THE MOST", n: 3, renk: RENK.altin, x: 1290 },
    { bas: K(1, "least"), ad: "ATE THE LEAST", n: 1, renk: RENK.gri, x: 1700 },
  ];
  const [sV, aV] = pop(t, K(1, "with those"), 0.45);
  return (
    <>
      <Kamera gorsel="tam/29" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={K(0, "15 studies")} metin="15 STUDIES" x={1420} y={300} boyut={150} renk={RENK.koyuYesil} hiza="orta" />
      <Not t={t} bas={K(0, "combined") } metin="combined in one 2017 analysis" x={1420} y={405} boyut={34} hiza="orta" genislik={700} />
      {t < son + 0.6 && pZ > 0 && (
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: 1 - eout(ilerle(t, son, 0.4)) }}>
          <line x1={1140} y1={620} x2={1140 + 560 * pZ} y2={620} stroke={RENK.lacivert} strokeWidth={7} strokeLinecap="round" />
          <polyline points={`${1115 + 560 * pZ},598 ${1145 + 560 * pZ},620 ${1115 + 560 * pZ},642`} fill="none" stroke={RENK.lacivert} strokeWidth={7} strokeLinecap="round" />
          <circle cx={1140} cy={620} r={14} fill={RENK.altin} />
          <text x={1140} y={685} style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, fill: RENK.lacivert }}>START</text>
          <text x={1700} y={685} textAnchor="end" style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, fill: RENK.lacivert }}>YEARS LATER</text>
        </svg>
      )}
      {kartlar.map((k) => {
        const [sc, al] = pop(t, k.bas, 0.5);
        return (
          <div key={k.ad} style={{ position: "absolute", left: k.x, top: 630, width: 340, height: 240, transform: `translate(-50%,-50%) scale(${sc})`,
            opacity: al, background: RENK.kagitAcik, border: `4px solid ${k.renk}`, borderRadius: 28, boxShadow: "0 10px 26px rgba(48,40,34,0.18)",
            display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 20 }}>
            <svg width={300} height={90}>
              {Array.from({ length: k.n }, (_, i) => (
                <g key={i} transform={`translate(${150 - k.n * 48 + i * 96} 5)`}>
                  <polygon points="4,58 84,24 84,70 4,80" fill="#EFC45C" stroke={RENK.murekkep} strokeWidth={4} strokeLinejoin="round" />
                  <circle cx={34} cy={62} r={7} fill="#C9962F" />
                  <circle cx={62} cy={50} r={5} fill="#C9962F" />
                </g>
              ))}
            </svg>
            <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 1, color: RENK.lacivert }}>{k.ad}</div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 1495, top: 630, transform: `translate(-50%,-50%) scale(${sV})`, opacity: aV,
        fontFamily: INTER, fontWeight: 800, fontSize: 32, color: RENK.gri }}>VS</div>
    </>
  );
};

export default S29;
