// Sahne 27 — grafik: öğünden sonra emilen likopen (salça vs taze).
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, INTER, RENK, SP, eout, ilerle, kelimeZamani } from "../kutuphane";

const S27: React.FC<SP> = ({ t, s }) => {
  const g = s.meta.grafik!;
  const K = kelimeZamani(s);
  const tTaze = K(0, "fresh tomatoes"), tOran = K(0, "3.8"), tSalca = K(0, "paste");
  const a = eout(ilerle(t, 0.2, 0.6));
  // taze çubuk (referans) baştan; salça çubuğu "3.8" denince yükselir
  const cubuklar = [
    { ...g.cubuklar[0], renk: RENK.mercan, bas: K(0, "after the meal") },
    { ...g.cubuklar[1], renk: RENK.koyuYesil, bas: tOran },
  ];
  const vurgu = (bas: number) => eout(ilerle(t, bas, 0.4));
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <Baslik t={t} bas={0.3} metin={g.baslik.toUpperCase()} x={960} y={190} boyut={80} renk={RENK.koyuYesil} hiza="orta" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 256, textAlign: "center", opacity: a, fontFamily: INTER, fontWeight: 500,
        fontSize: 34, color: RENK.lacivert }}>{g.alt}</div>
      <CubukGrafik t={t} bas={cubuklar[0].bas} cubuklar={cubuklar} x={360} y={430} w={1200} h={380} />
      {/* söylenen çubuğun altı çizilir */}
      <div style={{ position: "absolute", left: 1260 - 140, top: 872, width: 280 * vurgu(tSalca), height: 7, borderRadius: 4, background: RENK.altin }} />
      <div style={{ position: "absolute", left: 660 - 140, top: 872, width: 280 * vurgu(tTaze), height: 7, borderRadius: 4, background: RENK.altin }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 908, textAlign: "center", opacity: eout(ilerle(t, 1.0, 0.6)), fontFamily: INTER,
        fontWeight: 500, fontSize: 24, color: RENK.gri }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S27;
