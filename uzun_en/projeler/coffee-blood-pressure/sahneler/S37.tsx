import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, INTER, RENK, SP, VurguRozet, eout, ilerle, kelimeZamani } from "../kutuphane";

// Çok yüksek tansiyon grubunda kahve ve kalp kaynaklı ölüm riski (meta.grafik)
const S37: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik!;
  const t2 = K(0, "two or more"), t2x = K(0, "about twice"), tRef = K(0, "rarely or never"), t1 = K(1, "One cup");
  const baslar = [tRef, tRef + 0.35, t1, t2];
  const renkler = [RENK.gri, RENK.gri, RENK.koyuYesil, RENK.mercan];
  const cubuklar = g.cubuklar.map((c, i) => ({ ...c, bas: baslar[i], renk: renkler[i] }));
  const a = eout(ilerle(t, K(0, "that group"), 0.6));
  const aK = eout(ilerle(t, 1.0, 0.6));
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ position: "absolute", left: 160, top: 150, height: 6, width: 200 * a, background: RENK.altin }} />
      <Baslik t={t} bas={0.2} metin={g.baslik.toUpperCase()} x={156} y={222} boyut={80} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 284, opacity: a, fontFamily: INTER, fontWeight: 500, fontSize: 34, color: RENK.lacivert }}>{g.alt}</div>
      <CubukGrafik t={t} bas={1.2} cubuklar={cubuklar} x={300} y={450} w={1320} h={350} maks={2.4} />
      <VurguRozet t={t} bas={t2x} vurgu="≈ 2×" not="2+ cups vs. rarely or never" x={1600} y={140} renk={RENK.mercan} genislik={420} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 900, textAlign: "center", opacity: aK, fontFamily: INTER, fontWeight: 500, fontSize: 24, color: "#585862" }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S37;
