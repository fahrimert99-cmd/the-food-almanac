// Sahne 22 — 24 saatlik büyük tansiyondaki değişim: üç grup da düştü, fark anlamlı değil.
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, Hap, INTER, RENK, SP, eout, ilerle, kelimeZamani, pop } from "../kutuphane";

const S22: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik ?? { baslik: "", alt: "", cubuklar: [], kaynak: "" };
  const tDus = K(0, "edged down"), tUc = K(0, "all three"), tYok = K(0, "no watermelon"), tSans = K(1, "too small");
  const cubuklar = g.cubuklar.map((c, i) => ({ ...c, renk: i === 0 ? RENK.gri : i === 1 ? RENK.yesil : RENK.koyuYesil, bas: tDus + i * 0.3 }));
  const a = eout(ilerle(t, 0.2, 0.6));
  const aY = eout(ilerle(t, tYok, 0.4));
  const [sU, aU] = pop(t, tUc, 0.5);
  const [sS, aS] = pop(t, tSans, 0.55);
  const [alt1] = g.alt.split(" · ");
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ position: "absolute", left: 160, top: 130, height: 6, width: 200 * a, background: RENK.altin }} />
      <Baslik t={t} bas={0.15} metin={g.baslik.toUpperCase()} x={156} y={204} boyut={80} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 266, opacity: a, fontFamily: INTER, fontWeight: 500, fontSize: 34,
        color: RENK.lacivert }}>{alt1}</div>
      <div style={{ position: "absolute", right: 160, top: 262, opacity: aU, transform: `scale(${sU})` }}>
        <Hap metin="DOWN IN ALL 3" renk={RENK.yesil} />
      </div>
      <div style={{ position: "absolute", left: 355, top: 440, width: 330, height: 465, borderRadius: 24, opacity: aY,
        border: `4px dashed ${RENK.lacivert}`, boxSizing: "border-box" }} />
      <CubukGrafik t={t} bas={tDus} cubuklar={cubuklar} x={300} y={480} w={1320} h={340} maks={3.8} />
      <div style={{ position: "absolute", left: "50%", top: 352, transform: `translateX(-50%) scale(${sS})`, opacity: aS }}>
        <Hap metin="GROUP DIFFERENCES: COULD BE CHANCE" renk={RENK.mercan} boyut={32} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 926, textAlign: "center", opacity: eout(ilerle(t, 1.0, 0.6)),
        fontFamily: INTER, fontWeight: 500, fontSize: 22, color: "#585862" }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S22;
