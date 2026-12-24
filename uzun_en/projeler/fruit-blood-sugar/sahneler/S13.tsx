// Sahne 13 — grafik: elma/armut, muz; greyfurt benzer küçük ilişki.
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, INTER, RENK, SP, eout, ilerle, kelimeZamani, pop } from "../kutuphane";

const S13: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik ?? { baslik: "", alt: "", cubuklar: [], kaynak: "" };
  // yaban mersini ve üzüm önceki sahneden: baştan gelir; elma/armut ve muz söylenince
  const baslar = [0.3, 0.55, K(0, "7 percent") - 0.05, K(0, "5 percent") - 0.05];
  const renkler = ["#7F9674", "#7F9674", RENK.yesil, RENK.koyuYesil];
  const cubuklar = g.cubuklar.map((c, i) => ({ ...c, renk: renkler[i], bas: baslar[i] }));
  const a = eout(ilerle(t, 0.2, 0.6));
  const [sc, al] = pop(t, K(1, "Grapefruit"), 0.5);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ position: "absolute", left: 160, top: 150, height: 6, width: 200 * a, background: RENK.altin }} />
      <Baslik t={t} bas={0.25} metin={g.baslik.toUpperCase()} x={156} y={222} boyut={80} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 284, opacity: a, fontFamily: INTER, fontWeight: 500, fontSize: 34,
        color: RENK.lacivert }}>{g.alt}</div>
      <CubukGrafik t={t} bas={0.6} cubuklar={cubuklar} x={160} y={460} w={1240} h={340} />
      {/* greyfurt için sayı verilmiyor: çubuk yerine not kartı */}
      <div style={{ position: "absolute", left: 1470, top: 560, width: 330, opacity: al, transform: `scale(${sc})`, textAlign: "center",
        background: RENK.kagitAcik, border: `4px dashed ${RENK.altin}`, borderRadius: 26, padding: "22px 16px",
        boxShadow: "0 10px 26px rgba(48,40,34,0.14)", fontFamily: INTER, color: RENK.lacivert }}>
        <div style={{ fontWeight: 800, fontSize: 36 }}>Grapefruit</div>
        <div style={{ fontWeight: 600, fontSize: 28, marginTop: 8 }}>similar small link</div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 900, textAlign: "center", opacity: a, fontFamily: INTER,
        fontWeight: 500, fontSize: 24, color: RENK.gri }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S13;
