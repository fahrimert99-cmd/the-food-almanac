// Sahne 15 — iki saat sonraki artış: 18.00 yemeği +60, 21.00 yemeği +122 (meta.grafik).
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, INTER, RENK, SP, eout, ilerle, kelimeZamani, pop } from "../kutuphane";

const S15: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik ?? { baslik: "", alt: "", cubuklar: [], kaynak: "" };
  const baslar = [K(0, "60") - 0.05, K(1, "120") - 0.05];
  const cubuklar = g.cubuklar.map((c, i) => ({ ...c, renk: i ? RENK.mercan : RENK.yesil, bas: baslar[i] }));
  const a = eout(ilerle(t, 0.2, 0.6));
  const [sc, al] = pop(t, K(0, "Two hours"), 0.5);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ position: "absolute", left: 160, top: 130, height: 6, width: 200 * a, background: RENK.altin }} />
      <Baslik t={t} bas={0.3} metin={g.baslik.toUpperCase()} x={156} y={205} boyut={72} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 265, opacity: a, fontFamily: INTER, fontWeight: 500, fontSize: 34,
        color: RENK.lacivert }}>{g.alt}</div>
      <div style={{ position: "absolute", left: 160, top: 335, transform: `scale(${sc})`, transformOrigin: "0% 50%", opacity: al,
        border: `3px solid ${RENK.altin}`, background: RENK.kagitAcik, borderRadius: 999, padding: "8px 26px", fontFamily: INTER,
        fontWeight: 800, fontSize: 28, color: RENK.lacivert }}>2 HOURS AFTER DINNER</div>
      <CubukGrafik t={t} bas={1.2} cubuklar={cubuklar} x={360} y={480} w={1200} h={330} maks={135} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 905, textAlign: "center", opacity: eout(ilerle(t, 1, 0.6)),
        fontFamily: INTER, fontWeight: 500, fontSize: 24, color: "#585862" }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S15;
