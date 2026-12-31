// Sahne 20 — havuzlanmış sonuç: üst sayı ~3 puan; alt sayı istatistiksel olarak net değil.
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, Hap, INTER, RENK, SP, eout, ilerle, kelimeZamani, pop } from "../kutuphane";

const S20: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik ?? { baslik: "", alt: "", cubuklar: [], kaynak: "" };
  const tNet = K(1, "not statistically");
  const bas = [K(0, "three points") - 0.3, K(1, "under three") - 0.3];
  const net = t >= tNet;
  const cubuklar = g.cubuklar.map((c, i) => ({ ...c, bas: bas[i], renk: i === 0 ? RENK.yesil : net ? "#9A968C" : RENK.altin }));
  const a = eout(ilerle(t, 0.2, 0.6));
  const [sc, al] = pop(t, tNet, 0.5);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ position: "absolute", left: 160, top: 130, height: 6, width: 200 * a, background: RENK.altin }} />
      <Baslik t={t} bas={0.2} metin={g.baslik.toUpperCase()} x={156} y={202} boyut={76} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 264, opacity: a, fontFamily: INTER, fontWeight: 500, fontSize: 34,
        color: RENK.lacivert }}>{g.alt}</div>
      <CubukGrafik t={t} bas={0.8} cubuklar={cubuklar} x={300} y={450} w={1140} h={360} maks={3.8} />
      <div style={{ position: "absolute", left: 1445, top: 640, transform: `scale(${sc})`, transformOrigin: "0 50%", opacity: al }}>
        <Hap metin="NOT CLEAR" renk={RENK.mercan} boyut={34} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 900, textAlign: "center", opacity: eout(ilerle(t, 1.0, 0.6)),
        fontFamily: INTER, fontWeight: 500, fontSize: 24, color: "#585862" }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S20;
