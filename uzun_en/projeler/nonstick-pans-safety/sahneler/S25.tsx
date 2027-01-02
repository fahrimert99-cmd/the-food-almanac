// Sahne 25 — kaplamanın bozunma sıcaklığı ile mutfak sıcaklıkları (meta.grafik).
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, INTER, RENK, SP, eout, ilerle, kelimeZamani } from "../kutuphane";

const GX = 300, GY = 450, GW = 1320, GH = 360, MAKS = 800;

const S25: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik!;
  const baslar = [K(1, "212"), K(2, "480"), K(0, "680")].map((x) => x - 0.05);
  const renkler = [RENK.yesil, RENK.altin, RENK.mercan];
  const cubuklar = g.cubuklar.map((c, i) => ({ ...c, bas: baslar[i], renk: renkler[i] }));
  const a = eout(ilerle(t, 0.25, 0.6));
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ position: "absolute", left: 160, top: 130, height: 6, width: 200 * a, background: RENK.altin }} />
      <Baslik t={t} bas={0.3} metin={g.baslik.toUpperCase()} x={156} y={202} boyut={78} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 262, opacity: a, fontFamily: INTER, fontWeight: 500, fontSize: 34, color: RENK.lacivert }}>{g.alt}</div>
      <CubukGrafik t={t} bas={0.8} cubuklar={cubuklar} x={GX} y={GY} w={GW} h={GH} maks={MAKS} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 910, textAlign: "center", opacity: a, fontFamily: INTER, fontWeight: 500,
        fontSize: 24, color: "#585862" }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S25;
