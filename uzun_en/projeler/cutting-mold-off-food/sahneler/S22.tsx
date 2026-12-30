// Sahne 22 — grafik: toksinlerin belirdiği gün sayısı (oda sıcaklığı / serin).
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, INTER, RENK, SP, eout, ilerle, kelimeZamani } from "../kutuphane";

const S22: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik!;
  const baslar = [K(1, "seven days"), K(2, "fourteen"), K(2, "twenty-eight")];
  const renkler = [RENK.mercan, RENK.yesil, RENK.koyuYesil];
  const cubuklar = g.cubuklar.map((c, i) => ({ ...c, renk: renkler[i], bas: baslar[i] - 0.05 }));
  const a = eout(ilerle(t, 0.2, 0.6));
  const aAlt = eout(ilerle(t, K(0, "mattered"), 0.6));
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ position: "absolute", left: 160, top: 150, height: 6, width: 200 * a, background: RENK.altin }} />
      <Baslik t={t} bas={0.2} metin={g.baslik.toUpperCase()} x={156} y={222} boyut={80} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 284, opacity: aAlt, fontFamily: INTER, fontWeight: 500, fontSize: 34,
        color: RENK.lacivert }}>{g.alt}</div>
      <CubukGrafik t={t} bas={1.0} cubuklar={cubuklar} x={300} y={480} w={1320} h={340} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 908, textAlign: "center", opacity: aAlt, fontFamily: INTER,
        fontWeight: 500, fontSize: 24, color: RENK.gri }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S22;
