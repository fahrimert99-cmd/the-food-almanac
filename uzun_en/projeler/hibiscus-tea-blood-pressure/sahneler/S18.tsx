// Sahne 18 — sonuç: üst sayıdaki düşüş, hibisküs ve plasebo.
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, Ikon, RENK, SP, INTER, eout, ilerle, kelimeZamani, pop } from "../kutuphane";

const S18: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik!;
  const baslar = [K(0, "7.2") - 0.05, K(0, "1.3") - 0.05];
  const cubuklar = g.cubuklar.map((c, i) => ({ ...c, bas: baslar[i], renk: i ? "#8C8A93" : "#9E2F45" }));
  const a = eout(ilerle(t, 0.3, 0.6));
  const tFark = K(1, "That gap"), tAnl = K(1, "statistically");
  const pF = eout(ilerle(t, tFark, 0.6));
  const [sc, al] = pop(t, tAnl, 0.55);
  // çubuk tepeleri: GY + GH - deger/maks * GH
  const GY = 450, GH = 370, M = 8.3;
  const y1 = GY + GH - (g.cubuklar[0].deger / M) * GH, y2 = GY + GH - (g.cubuklar[1].deger / M) * GH;
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ position: "absolute", left: 160, top: 150, height: 6, width: 200 * a, background: RENK.altin }} />
      <Baslik t={t} bas={0.3} metin={g.baslik.toUpperCase()} x={156} y={222} boyut={84} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 286, opacity: a, fontFamily: INTER, fontWeight: 500, fontSize: 34, color: RENK.lacivert }}>{g.alt}</div>
      <CubukGrafik t={t} bas={baslar[0]} cubuklar={cubuklar} x={200} y={GY} w={1100} h={GH} maks={M} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <g opacity={pF} stroke={RENK.altin} strokeWidth={6} fill="none" strokeLinecap="round">
          <line x1={620} x2={1340} y1={y1} y2={y1} strokeDasharray="12 12" strokeWidth={3} />
          <line x1={1170} x2={1340} y1={y2} y2={y2} strokeDasharray="12 12" strokeWidth={3} />
          <line x1={1340} x2={1340} y1={y1} y2={y1 + (y2 - y1) * pF} />
        </g>
      </svg>
      <Ikon t={t} bas={tAnl} ad="onay" x={1590} y={500} boyut={110} zemin={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 1590, top: 580, transform: `translate(-50%, 0) scale(${sc})`, opacity: al, textAlign: "center",
        fontFamily: INTER, fontWeight: 800, fontSize: 36, lineHeight: 1.3, color: RENK.koyuYesil, whiteSpace: "nowrap" }}>
        STATISTICALLY<br />MEANINGFUL<br />GAP
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 912, textAlign: "center", opacity: eout(ilerle(t, 1, 0.6)),
        fontFamily: INTER, fontWeight: 500, fontSize: 24, color: RENK.gri }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S18;
