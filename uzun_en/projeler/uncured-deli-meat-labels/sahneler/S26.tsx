// Sahne 26 — grafik: tip 2 diyabet riski (farklı günlük miktarlar). Her çubuk sayısı söylenince yükselir.
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, INTER, RENK, SP, eout, ilerle, kelimeZamani, pop } from "../kutuphane";

const S26: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik ?? { baslik: "", alt: "", cubuklar: [], kaynak: "" };
  const baslar = [K(0, "15 percent"), K(1, "10 percent"), K(1, "8 percent")];
  const renkler = [RENK.mercan, RENK.koyuYesil, RENK.yesil];
  const cubuklar = g.cubuklar.map((c, i) => ({ ...c, renk: renkler[i], bas: baslar[i] - 0.05 }));
  const a = eout(ilerle(t, 0.2, 0.6));
  const [sc, al] = pop(t, K(1, "weaker finding"), 0.5);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ position: "absolute", left: 160, top: 130, height: 6, width: 200 * a, background: RENK.altin }} />
      <Baslik t={t} bas={0.25} metin={g.baslik.toUpperCase()} x={156} y={204} boyut={80} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 266, opacity: a, fontFamily: INTER, fontWeight: 600, fontSize: 34,
        color: RENK.lacivert }}>{g.alt}</div>
      <CubukGrafik t={t} bas={1.0} cubuklar={cubuklar} x={300} y={460} w={1320} h={340} maks={16} />
      {/* kümes hayvanı bulgusu daha zayıf */}
      <div style={{ position: "absolute", left: 1400, top: 392, transform: `translate(-50%, 0) scale(${sc})`, opacity: al,
        whiteSpace: "nowrap", background: RENK.kagitAcik, border: `3px solid ${RENK.altin}`, borderRadius: 999, padding: "8px 26px",
        fontFamily: INTER, fontWeight: 800, fontSize: 28, color: RENK.lacivert }}>WEAKER FINDING</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 900, textAlign: "center", opacity: a, fontFamily: INTER,
        fontWeight: 500, fontSize: 24, color: "#585862" }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S26;
