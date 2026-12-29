// Sahne 37 — günlük porsiyonlarda lif: her çubuk sayısı söylendiğinde yükselir.
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, INTER, RENK, SP, eout, ilerle, kelimeZamani } from "../kutuphane";

const GX = 300, GY = 450, GW = 1320, GH = 330;
// meta.grafik sırasıyla: ad, porsiyon, cümle, söylenen ifade
const OGELER = [
  { ad: "Raspberries", porsiyon: "1 cup", k: 1, ifade: "8 grams" },
  { ad: "Popcorn", porsiyon: "3 cups", k: 0, ifade: "5.8" },
  { ad: "Pumpkin seeds", porsiyon: "1 oz, whole with shells", k: 1, ifade: "5.2" },
  { ad: "Almonds", porsiyon: "1 oz", k: 1, ifade: "3.5" },
];
// porsiyon adı, yiyeceğin söylendiği anda belirir
const ADLAR = ["raspberries", "popcorn", "pumpkin", "almonds"];

const S37: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik!;
  const cubuklar = g.cubuklar.map((c, i) => ({
    ...c, etiket: OGELER[i].ad, bas: K(OGELER[i].k, OGELER[i].ifade) - 0.05, renk: i === 1 ? RENK.koyuYesil : RENK.yesil,
  }));
  const a = eout(ilerle(t, 0.2, 0.6));
  const gw = GW / cubuklar.length;
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ position: "absolute", left: 160, top: 150, height: 6, width: 200 * a, background: RENK.altin }} />
      <Baslik t={t} bas={0.3} metin={g.baslik.toUpperCase()} x={156} y={222} boyut={80} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 284, opacity: a, fontFamily: INTER, fontWeight: 500, fontSize: 34,
        color: RENK.lacivert }}>{g.alt}</div>
      <CubukGrafik t={t} bas={1.0} cubuklar={cubuklar} x={GX} y={GY} w={GW} h={GH} maks={8.8} />
      {OGELER.map((o, i) => (
        <div key={o.ad} style={{ position: "absolute", left: GX + gw * (i + 0.5), top: GY + GH + 64, transform: "translateX(-50%)",
          opacity: eout(ilerle(t, K(i === 1 ? 0 : 1, ADLAR[i]), 0.4)), fontFamily: INTER, fontWeight: 600, fontSize: 26,
          color: RENK.gri, whiteSpace: "nowrap" }}>{o.porsiyon}</div>
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 908, textAlign: "center", opacity: eout(ilerle(t, 1.0, 0.6)),
        fontFamily: INTER, fontWeight: 500, fontSize: 24, color: "#585862" }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S37;
