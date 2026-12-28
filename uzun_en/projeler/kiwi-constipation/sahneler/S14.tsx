// Sahne 14 — ana hedefe ulaşanlar (grafik): erik, psyllium, kivi.
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, Hap, INTER, RENK, SP, eout, ilerle, kelimeZamani, pop } from "../kutuphane";

const S14: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik ?? { baslik: "", alt: "", cubuklar: [], kaynak: "" };
  const ifadeler = ["67 percent", "64 percent", "45 percent"];
  const renkler = [RENK.altin, "#8A7A66", RENK.yesil];
  const cubuklar = g.cubuklar.map((c, i) => ({ ...c, renk: renkler[i], bas: K(0, ifadeler[i]) - 0.05 }));
  const a = eout(ilerle(t, 0.2, 0.6));
  const [sc, al] = pop(t, K(1, "could be chance"), 0.55);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ position: "absolute", left: 160, top: 130, height: 6, width: 200 * a, background: RENK.altin }} />
      <Baslik t={t} bas={0.15} metin={g.baslik.toUpperCase()} x={156} y={205} boyut={84} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 268, opacity: a, fontFamily: INTER, fontWeight: 500, fontSize: 34, color: RENK.lacivert }}>{g.alt}</div>
      <CubukGrafik t={t} bas={cubuklar[0]?.bas ?? 1} cubuklar={cubuklar} x={300} y={450} w={1320} h={350} maks={75} />
      <div style={{ position: "absolute", right: 160, top: 180, transform: `scale(${sc})`, transformOrigin: "100% 50%", opacity: al }}>
        <Hap metin="SMALL GROUPS: GAPS COULD BE CHANCE" renk={RENK.mercan} boyut={28} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 900, textAlign: "center", opacity: eout(ilerle(t, 1, 0.6)),
        fontFamily: INTER, fontWeight: 500, fontSize: 24, color: "#585862" }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S14;
