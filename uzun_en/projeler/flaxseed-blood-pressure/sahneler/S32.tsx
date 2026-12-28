// Sahne 32 — grafik: öğütülmüşe göre emilen lignan (%100 / %43 / %28). Bu emilim ölçümü, tansiyon değil.
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, Hap, INTER, RENK, SP, eout, ilerle, kelimeZamani, pop } from "../kutuphane";

const S32: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik ?? { baslik: "", alt: "", cubuklar: [], kaynak: "" };
  const baslar = [K(0, "ground seed"), K(0, "43 percent"), K(0, "28 percent")].map((x) => x - 0.05);
  const cubuklar = g.cubuklar.map((c, i) => ({ ...c, renk: i === 0 ? RENK.koyuYesil : i === 1 ? RENK.yesil : RENK.altin, bas: baslar[i] }));
  const a = eout(ilerle(t, 0.2, 0.6));
  const [sc, al] = pop(t, K(1, "absorption"), 0.5);
  const [sc2, al2] = pop(t, K(1, "not blood pressure"), 0.5);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ position: "absolute", left: 160, top: 150, height: 6, width: 200 * a, background: RENK.altin }} />
      <Baslik t={t} bas={0.3} metin={g.baslik.toUpperCase()} x={156} y={222} boyut={80} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 284, opacity: a, fontFamily: INTER, fontWeight: 500, fontSize: 34,
        color: RENK.lacivert }}>{g.alt}</div>
      <div style={{ position: "absolute", right: 160, top: 180, display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 16 }}>
        <div style={{ transform: `scale(${sc})`, opacity: al }}><Hap metin="MEASURED ABSORPTION" renk={RENK.yesil} /></div>
        <div style={{ transform: `scale(${sc2})`, opacity: al2 }}><Hap metin="NOT BLOOD PRESSURE" renk={RENK.mercan} /></div>
      </div>
      <CubukGrafik t={t} bas={baslar[0]} cubuklar={cubuklar} x={300} y={460} w={1320} h={350} maks={105} />
      <div style={{ position: "absolute", left: 160, right: 160, top: 900, opacity: eout(ilerle(t, 1.0, 0.6)), textAlign: "center",
        fontFamily: INTER, fontWeight: 500, fontSize: 24, color: "#585862" }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S32;
