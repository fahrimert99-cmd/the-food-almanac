// Sahne 14 — grafik: haftada 3 porsiyon başına tip 2 diyabet oranı.
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, Hap, INTER, RENK, SP, eout, ilerle, kelimeZamani, pop } from "../kutuphane";

const S14: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik!;
  const baslar = [K(1, "20 percent") - 0.05, K(1, "diabetes"), K(2, "1 percent") - 0.05];
  const renkler = [RENK.mercan, RENK.gri, RENK.yesil];
  const cubuklar = g.cubuklar.map((c, i) => ({ ...c, bas: baslar[i], renk: renkler[i] }));
  const a = eout(ilerle(t, 0.15, 0.5));
  const [sc, al] = pop(t, K(2, "chance") - 0.1, 0.5);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ position: "absolute", left: 160, top: 150, height: 6, width: 200 * a, background: RENK.altin }} />
      <Baslik t={t} bas={0.2} metin={g.baslik.toUpperCase()} x={156} y={222} boyut={80} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 284, opacity: eout(ilerle(t, K(1, "three"), 0.5)), fontFamily: INTER,
        fontWeight: 500, fontSize: 34, color: RENK.lacivert }}>{g.alt}</div>
      <CubukGrafik t={t} bas={0.5} cubuklar={cubuklar} x={300} y={470} w={1320} h={330} maks={24} />
      <div style={{ position: "absolute", left: 1400, top: 610, transform: `translate(-50%, 0) scale(${sc})`, opacity: al }}>
        <Hap metin="COULD BE CHANCE" renk={RENK.altin} boyut={28} />
      </div>
      <div style={{ position: "absolute", left: 160, right: 160, top: 900, opacity: eout(ilerle(t, 1.0, 0.6)), textAlign: "center",
        fontFamily: INTER, fontWeight: 500, fontSize: 24, color: "#585862" }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S14;
