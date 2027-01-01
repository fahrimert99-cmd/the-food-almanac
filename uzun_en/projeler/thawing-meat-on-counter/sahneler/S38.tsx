// Sahne 38 — Süre karşılaştırması: buzdolabı ≈ 24 saat, soğuk su ≤ 1 saat.
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, Hap, INTER, RENK, SP, eout, ilerle, kelimeZamani, pop } from "../kutuphane";

const S38: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), g = s.meta.grafik!;
  const a = eout(ilerle(t, 0.2, 0.6));
  const tSu = K(1, "an hour"), tDolap = K(1, "full day");
  const cubuklar = [
    { ...g.cubuklar[0], renk: RENK.koyuYesil, bas: tDolap },
    { ...g.cubuklar[1], renk: RENK.altin, bas: tSu },
  ];
  const [sc, al] = pop(t, K(0, "quicker"), 0.5);
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, #F6F3EC 62%, #EFE9DC 100%)" }}>
      <div style={{ position: "absolute", left: 160, top: 130, height: 6, width: 200 * a, background: RENK.altin }} />
      <Baslik t={t} bas={0.1} metin={g.baslik.toUpperCase()} x={156} y={210} boyut={82} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 276, opacity: a, fontFamily: INTER, fontWeight: 500, fontSize: 34, color: RENK.lacivert }}>{g.alt}</div>
      <div style={{ position: "absolute", left: 1600, top: 310, opacity: al, transform: `translate(-50%, -50%) scale(${sc})` }}>
        <Hap metin="FAR QUICKER" renk={RENK.altin} boyut={36} />
      </div>
      <CubukGrafik t={t} bas={K(1, "package")} cubuklar={cubuklar} x={300} y={450} w={1320} h={340} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 900, textAlign: "center", opacity: a, fontFamily: INTER, fontWeight: 500,
        fontSize: 24, color: RENK.gri }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S38;
