// Sahne 15 — sonuç grafiği: günlük kola içen kadınlarda kalça yoğunluğu.
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, INTER, RENK, SP, eout, ilerle, kelimeZamani } from "../kutuphane";

const S15: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik!;
  const baslar = [K(0, "3.7"), K(0, "5.4")];
  const cubuklar = g.cubuklar.map((c, i) => ({ ...c, bas: baslar[i] - 0.05, renk: i ? RENK.koyuYesil : RENK.mercan }));
  const aAlt = eout(ilerle(t, K(0, "women"), 0.6));
  const aA = eout(ilerle(t, K(0, "neck"), 0.5)), aW = eout(ilerle(t, K(0, "Ward's"), 0.5));
  const aK = eout(ilerle(t, 1.5, 0.6));
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <Baslik t={t} bas={0.3} metin={g.baslik.toUpperCase()} x={156} y={170} boyut={78} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 240, opacity: aAlt, fontFamily: INTER, fontWeight: 600, fontSize: 34,
        color: RENK.lacivert }}>{g.alt}</div>
      <CubukGrafik t={t} bas={1.2} cubuklar={cubuklar} x={300} y={420} w={1320} h={360} maks={6.2} />
      {[{ a: aA, x: 630, m: "neck of the thigh bone" }, { a: aW, x: 1290, m: "a nearby hip spot" }].map((o) => (
        <div key={o.m} style={{ position: "absolute", left: o.x, top: 848, transform: "translateX(-50%)", opacity: o.a, whiteSpace: "nowrap",
          fontFamily: INTER, fontWeight: 500, fontSize: 28, color: RENK.lacivert }}>{o.m}</div>
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 912, textAlign: "center", opacity: aK, fontFamily: INTER, fontWeight: 500,
        fontSize: 24, color: "#585862" }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S15;
