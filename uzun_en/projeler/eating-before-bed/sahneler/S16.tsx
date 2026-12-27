// Sahne 16 — "iki katı" sayısına temkinli bak: daha uzun açlık, daha düşük başlangıç; son değerler daha yakın.
import React from "react";
import { BaslikBlok, INTER, Kamera, Liste, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

// Temsili şema (sayısız): [x, başlangıç y, bitiş y]
const SEMA = [
  { x: 1290, bas: 790, son: 710, ad: "EARLY", renk: RENK.yesil },
  { x: 1600, bas: 830, son: 670, ad: "LATE", renk: RENK.mercan },
];

const S16: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tFark = K(2, "final readings");
  const aS = eout(ilerle(t, K(2, "started from"), 0.5));
  const pOk = eout(ilerle(t, K(2, "started from") + 0.2, 1.0));
  const aSon = eout(ilerle(t, tFark, 0.5));
  return (
    <>
      <Kamera gorsel="tam/16" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 20, 1830])} />
      <VurguRozet t={t} bas={K(0, "double")} bitis={K(1, "careful") - 0.1} vurgu="≈ 2×" not="the rise" x={1440} y={300} boyut={150} genislik={440} />
      <BaslikBlok t={t} bas={K(1, "careful")} satirlar={["READ WITH", "CARE"]} x={1440} y={130} boyut={92} hiza="orta" />
      <Not t={t} bas={K(1, "number")} metin="a small study, different starting levels" x={1440} y={285} boyut={30} hiza="orta" genislik={800} />
      <Liste t={t} x={1150} y={360} aralik={76} boyut={34} isaret="nokta" ogeler={[
        { bas: K(2, "longer fast"), metin: "LONGER FAST BEFORE", renk: RENK.altin },
        { bas: K(2, "lower level"), metin: "LOWER STARTING LEVEL", renk: RENK.altin },
      ]} />
      <div style={{ position: "absolute", left: 1150, top: 540, width: 610, height: 400, borderRadius: 26, opacity: aS,
        background: "#FCF8EC", border: `3px solid ${RENK.lacivert}` }} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <g opacity={aS} fontFamily={INTER} fontWeight={800}>
          <text x={1455} y={585} textAnchor="middle" fontSize={22} letterSpacing={3} fill={RENK.gri}>ILLUSTRATIVE</text>
          {SEMA.map((o) => {
            const uc = o.bas + (o.son - o.bas) * pOk;
            return (
              <g key={o.ad}>
                <line x1={o.x - 55} x2={o.x + 55} y1={o.bas} y2={o.bas} stroke={o.renk} strokeWidth={8} />
                <line x1={o.x} x2={o.x} y1={o.bas} y2={uc + 14} stroke={o.renk} strokeWidth={14} />
                <path d={`M ${o.x - 22} ${uc + 22} L ${o.x} ${uc} L ${o.x + 22} ${uc + 22} Z`} fill={o.renk} />
                <text x={o.x} y={885} textAnchor="middle" fontSize={28} fill={RENK.lacivert}>{o.ad}</text>
              </g>
            );
          })}
        </g>
        <g opacity={aSon} fontFamily={INTER} fontWeight={800}>
          {SEMA.map((o) => (
            <line key={o.ad} x1={o.x} x2={1455} y1={o.son} y2={o.son} stroke={RENK.lacivert} strokeWidth={3} strokeDasharray="10 8" />
          ))}
          <text x={1455} y={637} textAnchor="middle" fontSize={26} fill={RENK.lacivert}>FINAL LEVELS: CLOSER</text>
          <text x={1455} y={920} textAnchor="middle" fontSize={20} fill={RENK.gri}>arrow = rise · base line = start</text>
        </g>
      </svg>
    </>
  );
};

export default S16;
