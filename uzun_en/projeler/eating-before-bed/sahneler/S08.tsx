// Sahne 8 — grafik: erken ve geç akşam yemeğinden sonraki glukoz tepesi.
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, INTER, RENK, SP, eout, ilerle, kelimeZamani } from "../kutuphane";

const S08: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik!;
  const baslar = [K(0, "127") - 0.05, K(1, "150") - 0.05];
  const cubuklar = g.cubuklar.map((c, i) => ({ ...c, bas: baslar[i], renk: i ? RENK.mercan : RENK.koyuYesil }));
  const a = eout(ilerle(t, 0.2, 0.6));
  const aEt1 = eout(ilerle(t, K(0, "early dinner"), 0.5));
  const aEt2 = eout(ilerle(t, K(1, "late one"), 0.5));
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ position: "absolute", left: 160, top: 130, height: 6, width: 200 * a, background: RENK.altin }} />
      <Baslik t={t} bas={0.3} metin={g.baslik.toUpperCase()} x={156} y={202} boyut={80} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 264, opacity: a, fontFamily: INTER, fontWeight: 500, fontSize: 34,
        color: RENK.lacivert }}>{g.alt}</div>
      <CubukGrafik t={t} bas={0.6} cubuklar={cubuklar.map((c) => ({ ...c, etiket: "" }))} x={360} y={440} w={1200} h={340} maks={165} />
      {/* çubuk adları yemek anılınca gelir */}
      {cubuklar.map((c, i) => (
        <div key={i} style={{ position: "absolute", left: 660 + i * 600, top: 800, transform: "translateX(-50%)", opacity: i ? aEt2 : aEt1,
          fontFamily: INTER, fontWeight: 800, fontSize: 34, color: RENK.lacivert, whiteSpace: "nowrap" }}>{c.etiket}</div>
      ))}
      <div style={{ position: "absolute", left: 160, right: 160, top: 890, opacity: a, textAlign: "center", fontFamily: INTER,
        fontWeight: 500, fontSize: 24, color: "#585862" }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S08;
