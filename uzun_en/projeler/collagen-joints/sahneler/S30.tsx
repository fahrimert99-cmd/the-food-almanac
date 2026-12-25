// Sahne 30 — yorum yazısı: 2 puanlık değişim, hastaların fark edeceği aralığın alt ucuna yakın (temsili ölçek).
import React from "react";
import { INTER, ANTON, KaynakEtiketi, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S30: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tNokta = K(0, "2 point change");
  const tAlt = K(0, "low end");
  const tFark = K(0, "actually notice");
  const aK = eout(ilerle(t, tNokta - 0.3, 0.5));
  const pBant = eout(ilerle(t, tAlt - 0.4, 0.9));
  const [sc, al] = pop(t, tNokta, 0.55);
  const X0 = 420, X1 = 1500, xm = X0 + 320;
  return (
    <>
      <Kamera gorsel="tam/30" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 20, 1820])} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(0, "published commentary")} />}
      <div style={{ position: "absolute", left: 300, top: 660, width: 1320, height: 280, opacity: aK, borderRadius: 30,
        background: "#FCF8EC", border: `4px solid ${RENK.lacivert}`, boxShadow: "0 14px 34px rgba(30,24,20,0.35)" }} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <g opacity={aK}>
          <line x1={X0} y1={820} x2={X1} y2={820} stroke={RENK.lacivert} strokeWidth={8} strokeLinecap="round" />
          <text x={X1} y={916} textAnchor="end" style={{ fontFamily: INTER, fontWeight: 800, fontSize: 22, letterSpacing: 2, fill: "#8A8478" }}>ILLUSTRATIVE</text>
        </g>
        {/* fark edilebilir değişim aralığı */}
        <rect x={xm - 80} y={790} width={(X1 - xm + 80) * pBant} height={60} rx={14} fill={RENK.yesil} opacity={0.3} />
        <text x={X1} y={884} textAnchor="end" opacity={eout(ilerle(t, tFark - 0.5, 0.5))}
          style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, fill: RENK.koyuYesil }}>what patients would actually notice →</text>
        <text x={xm - 80} y={884} opacity={eout(ilerle(t, tAlt, 0.4))}
          style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, fill: RENK.mercan }}>↑ low end</text>
        <g opacity={al} transform={`translate(${xm} 820) scale(${sc})`}>
          <circle r={24} fill={RENK.mercan} stroke="#fff" strokeWidth={6} />
          <text y={-52} textAnchor="middle" style={{ fontFamily: ANTON, fontSize: 70, fill: RENK.mercan }}>2 POINTS</text>
        </g>
      </svg>
    </>
  );
};

export default S30;
