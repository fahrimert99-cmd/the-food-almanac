// Sahne 27 — grafik: tek başına püre 108, tavuk + yağ + salata ile 54.
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, Hap, INTER, RENK, SP, VurguRozet, eout, ilerle, kelimeZamani, pop } from "../kutuphane";

const S27: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik ?? { baslik: "", alt: "", cubuklar: [], kaynak: "" };
  const baslar = [0.5, K(0, "54") - 0.1];
  const cubuklar = g.cubuklar.map((c, i) => ({ ...c, renk: i ? RENK.koyuYesil : RENK.mercan, bas: baslar[i] }));
  const a = eout(ilerle(t, 0.2, 0.6));
  const aH = eout(ilerle(t, K(1, "healthy volunteers"), 0.5));
  const ekler = [["CHICKEN BREAST", "chicken breast"], ["CANOLA OIL", "canola oil"], ["SALAD", "salad"]];
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ position: "absolute", left: 160, top: 150, height: 6, width: 200 * a, background: RENK.altin }} />
      <Baslik t={t} bas={0.3} metin={g.baslik.toUpperCase()} x={156} y={222} boyut={80} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 284, opacity: a, fontFamily: INTER, fontWeight: 500, fontSize: 34,
        color: RENK.lacivert }}>{g.alt}</div>
      <div style={{ position: "absolute", left: 160, top: 350, display: "flex", gap: 16 }}>
        {ekler.map(([m, f]) => {
          const [sc, al] = pop(t, K(0, f), 0.5);
          return <div key={m} style={{ transform: `scale(${sc})`, opacity: al }}><Hap metin={m} renk={RENK.yesil} boyut={28} /></div>;
        })}
      </div>
      <CubukGrafik t={t} bas={0.5} cubuklar={cubuklar} x={260} y={500} w={1040} h={320} maks={120} />
      <VurguRozet t={t} bas={K(1, "half as much")} vurgu="≈ HALF" not="the glycemic index" x={1590} y={520} genislik={440} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 1370, width: 440, top: 740, opacity: aH, textAlign: "center", fontFamily: INTER,
        fontWeight: 800, fontSize: 28, lineHeight: 1.35, color: RENK.lacivert }}>
        HEALTHY VOLUNTEERS<br /><span style={{ color: RENK.mercan, opacity: eout(ilerle(t, K(1, "not people"), 0.4)) }}>not people with diabetes</span>
      </div>
      <div style={{ position: "absolute", left: 160, right: 160, top: 912, opacity: a, textAlign: "center", fontFamily: INTER,
        fontWeight: 500, fontSize: 24, color: "#585862" }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S27;
