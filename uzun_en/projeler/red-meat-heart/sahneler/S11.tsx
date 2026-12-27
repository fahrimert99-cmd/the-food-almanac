import React from "react";
import { ANTON, INTER, AbsoluteFill, Baslik, CubukGrafik, RENK, SP, eout, ilerle, kelimeZamani } from "../kutuphane";

// Grafik: günde 50 g başına risk (başlık solda, çubuklar sağda)
const S11: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik!;
  const b9 = K(0, "9 percent") - 0.05, b18 = K(0, "18 percent") - 0.05;
  const gr = eout(ilerle(t, K(0, "50 grams"), 0.5));
  const oz = eout(ilerle(t, K(0, "a little under two ounces"), 0.5));
  const k = eout(ilerle(t, 1.0, 0.6));
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 60% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <Baslik t={t} bas={0.2} metin="HEART DISEASE" x={120} y={260} boyut={84} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "risk")} metin="RISK" x={120} y={360} boyut={84} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 124, top: 470, opacity: gr, background: "#FCF8EC", border: `4px solid ${RENK.altin}`,
        borderRadius: 26, padding: "14px 40px 20px", textAlign: "center" }}>
        <div style={{ fontFamily: ANTON, fontSize: 96, color: RENK.altin, lineHeight: 1.1 }}>50 g</div>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, color: RENK.lacivert }}>a day</div>
        <div style={{ opacity: oz, fontFamily: INTER, fontWeight: 500, fontSize: 28, color: RENK.lacivert, marginTop: 6 }}>≈ 1.8 ounces</div>
      </div>
      <CubukGrafik t={t} bas={1.0} x={720} y={320} w={1080} h={480} maks={21} cubuklar={[
        { ...g.cubuklar[0], renk: RENK.yesil, bas: b9 },
        { ...g.cubuklar[1], renk: RENK.mercan, bas: b18 },
      ]} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 900, textAlign: "center", opacity: k, fontFamily: INTER,
        fontWeight: 500, fontSize: 24, color: RENK.gri }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};
export default S11;
