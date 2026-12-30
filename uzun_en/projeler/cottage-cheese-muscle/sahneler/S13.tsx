// Sahne 13 — sonuç grafiği: yalnızca 40 g belirgin biçimde yüksek.
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, INTER, RENK, SP, eout, ilerle, kelimeZamani, pop } from "../kutuphane";

const GX = 260, GY = 450, GW = 1400, GH = 360, MAKS = 0.05;

const S13: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik!;
  const t40 = K(1, "40 gram"), tUc = K(1, "about a third"), tIki = K(2, "two smaller");
  const baslar = [K(0, "what they found"), tIki, tIki + 0.35, t40];
  const cubuklar = g.cubuklar.map((c, i) => ({ ...c, bas: baslar[i], renk: i === 0 ? RENK.gri : i === 3 ? RENK.koyuYesil : RENK.yesil }));
  const gw = GW / 4;
  const a = eout(ilerle(t, 0.2, 0.6));
  const aCiz = eout(ilerle(t, K(1, "than placebo"), 0.8));
  const [sc, al] = pop(t, tUc, 0.55);
  const [sn, an] = pop(t, K(2, "not clearly different"), 0.55);
  const yP = GY + GH - (0.033 / MAKS) * GH;
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ position: "absolute", left: 160, top: 130, height: 6, width: 200 * a, background: RENK.altin }} />
      <Baslik t={t} bas={0.2} metin={g.baslik.toUpperCase()} x={156} y={204} boyut={80} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 264, opacity: a, fontFamily: INTER, fontWeight: 500, fontSize: 32, color: RENK.lacivert }}>{g.alt}</div>
      <CubukGrafik t={t} bas={0.4} cubuklar={cubuklar} x={GX} y={GY} w={GW} h={GH} maks={MAKS} />
      {/* plasebo düzeyi kesikli çizgi */}
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <line x1={GX + gw * 0.5} x2={GX + gw * 0.5 + gw * 3.3 * aCiz} y1={yP} y2={yP} stroke={RENK.mercan} strokeWidth={4} strokeDasharray="14 10" opacity={aCiz} />
      </svg>
      <div style={{ position: "absolute", left: GX + gw * 3.5, top: 310, transform: `translate(-50%, 0) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
        background: RENK.altin, color: "#fff", borderRadius: 999, padding: "10px 28px", fontFamily: INTER, fontWeight: 800, fontSize: 28 }}>
        ≈ A THIRD HIGHER
      </div>
      <div style={{ position: "absolute", left: GX + gw * 2, top: 340, transform: `translate(-50%, 0) scale(${sn})`, opacity: an, whiteSpace: "nowrap",
        background: RENK.kagitAcik, border: `3px solid ${RENK.yesil}`, color: RENK.lacivert, borderRadius: 999, padding: "10px 28px",
        fontFamily: INTER, fontWeight: 800, fontSize: 28 }}>
        NOT CLEARLY DIFFERENT
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 900, textAlign: "center", opacity: a, fontFamily: INTER, fontWeight: 500,
        fontSize: 24, color: RENK.gri }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S13;
