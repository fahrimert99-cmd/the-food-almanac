// Sahne 28 — ortalama LDL, dört diyet
import React from "react";
import { AbsoluteFill, ANTON, Baslik, CubukGrafik, INTER, RENK, SP, eout, ilerle, kelimeZamani } from "../kutuphane";

const S28: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), g = s.meta.grafik!;
  // çubuk sırası meta ile aynı: 86, 91, 95, 102
  const zaman = [K(0, "86"), K(0, "91"), K(1, "95"), K(1, "102")];
  const cubuklar = g.cubuklar.map((c, i) => ({ ...c, bas: zaman[i] - 0.05, renk: i % 2 ? RENK.mercan : RENK.yesil }));
  const a = eout(ilerle(t, 0.15, 0.5));
  const grupAdi = (bas: number, x: number, metin: string) => (
    <div style={{ position: "absolute", left: x, top: 345, transform: "translateX(-50%)", opacity: eout(ilerle(t, bas, 0.5)), width: 560,
      textAlign: "center", paddingBottom: 8, borderBottom: `5px solid ${RENK.altin}`, fontFamily: ANTON, fontSize: 40, letterSpacing: 2, color: RENK.lacivert }}>{metin}</div>
  );
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <Baslik t={t} bas={0.2} metin="AVERAGE LDL CHOLESTEROL (MG/DL)" x={960} y={175} boyut={76} hiza="orta" renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 240, textAlign: "center", opacity: a, fontFamily: INTER, fontWeight: 500, fontSize: 34, color: RENK.lacivert }}>{g.alt}</div>
      {grupAdi(K(0, "low"), 630, "LOW SATURATED FAT")}
      {grupAdi(K(1, "high"), 1290, "HIGH SATURATED FAT")}
      <CubukGrafik t={t} bas={0.8} cubuklar={cubuklar} x={300} y={500} w={1320} h={320} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 900, textAlign: "center", opacity: a, fontFamily: INTER, fontWeight: 500, fontSize: 24, color: RENK.gri }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};
export default S28;
