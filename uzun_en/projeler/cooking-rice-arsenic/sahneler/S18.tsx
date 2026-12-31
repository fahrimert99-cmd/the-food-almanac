// Sahne 18 — FDA bilim insanlarının testi: pirinç türüne göre ortalama düşüş (meta.grafik).
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, Hap, INTER, RENK, SP, eout, ilerle, kelimeZamani, pop } from "../kutuphane";

// Zamanlı hap: x,y = merkez
const Cip: React.FC<{ t: number; bas: number; metin: string; x: number; y: number; renk: string }> = ({ t, bas, metin, x, y, renk }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
      <Hap metin={metin} renk={renk} />
    </div>
  );
};

const S18: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik!;
  const baslar = ["40 percent", "50 percent", "60 percent"].map((f) => K(0, f) - 0.05);
  const renkler = [RENK.yesil, RENK.altin, RENK.koyuYesil];
  const adlar = ["Long-grain white", "Brown", "Parboiled"];
  const cubuklar = g.cubuklar.map((c, i) => ({ ...c, etiket: adlar[i], renk: renkler[i], bas: baslar[i] }));
  const a = eout(ilerle(t, 0.2, 0.6));
  const aAlt = eout(ilerle(t, K(0, "average"), 0.6));
  const aK = eout(ilerle(t, 1.2, 0.6));
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ position: "absolute", left: 160, top: 150, height: 6, width: 200 * a, background: RENK.altin }} />
      <Baslik t={t} bas={0.3} metin={g.baslik.toUpperCase()} x={156} y={222} boyut={80} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 284, opacity: aAlt, fontFamily: INTER, fontWeight: 500, fontSize: 34,
        color: RENK.lacivert }}>{g.alt}</div>
      <Cip t={t} bas={K(0, "FDA")} metin="FDA SCIENTISTS' TESTS" x={1600} y={300} renk={RENK.lacivert} />
      <CubukGrafik t={t} bas={1.2} cubuklar={cubuklar} x={300} y={470} w={1320} h={350} maks={70} />
      <div style={{ position: "absolute", left: 160, right: 160, top: 915, textAlign: "center", opacity: aK, fontFamily: INTER,
        fontWeight: 500, fontSize: 24, color: "#585862" }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S18;
