// Sahne 19 — grafik: domates alımı ve prostat kanseri riski (birleşik analiz).
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, Hap, INTER, RENK, SP, eout, ilerle, kelimeZamani, pop } from "../kutuphane";

const S19: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik!;
  const baslar = [K(0, "19 percent"), K(0, "16 percent") - 0.1, K(1, "Raw tomatoes")];
  const renkler = [RENK.koyuYesil, RENK.yesil, RENK.gri];
  const cubuklar = g.cubuklar.map((c, i) => ({ ...c, renk: renkler[i], bas: baslar[i] - 0.05 }));
  const a = eout(ilerle(t, 0.2, 0.6));
  const [s1, a1] = pop(t, K(1, "no clear"), 0.5);
  const [s2, a2] = pop(t, K(2, "compare"), 0.5);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ position: "absolute", left: 160, top: 130, height: 6, width: 200 * a, background: RENK.altin }} />
      <Baslik t={t} bas={0.3} metin={g.baslik.toUpperCase()} x={156} y={204} boyut={80} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 266, opacity: a, fontFamily: INTER, fontWeight: 500, fontSize: 34, color: RENK.lacivert }}>{g.alt}</div>
      <CubukGrafik t={t} bas={cubuklar[0].bas} cubuklar={cubuklar} x={300} y={440} w={1320} h={340} maks={21} />
      <div style={{ position: "absolute", left: 1400, top: 540, transform: `translate(-50%,0) scale(${s1})`, opacity: a1 }}>
        <Hap metin="NO CLEAR DIFFERENCE" renk={RENK.mercan} boyut={26} />
      </div>
      <div style={{ position: "absolute", left: 960, top: 330, transform: `translate(-50%,0) scale(${s2})`, opacity: a2 }}>
        <Hap metin="ATE MORE  vs  ATE LESS" renk={RENK.altin} boyut={30} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 890, textAlign: "center", opacity: eout(ilerle(t, 1.0, 0.6)), fontFamily: INTER,
        fontWeight: 500, fontSize: 24, color: RENK.gri }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S19;
