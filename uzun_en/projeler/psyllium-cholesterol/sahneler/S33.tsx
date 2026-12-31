// Sahne 33 — kabızlık meta-analizi: yanıt verenlerin oranı (tüm lif takviyeleri).
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, Hap, INTER, RENK, SP, eout, ilerle, kelimeZamani, pop } from "../kutuphane";

// x,y = merkez
const PopHap: React.FC<{ t: number; bas: number; metin: string; renk: string; x: number; y: number; boyut?: number }> = ({
  t, bas, metin, renk, x, y, boyut = 34,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  if (al <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: al, transform: `translate(-50%, -50%) scale(${sc})`, whiteSpace: "nowrap" }}>
      <Hap metin={metin} renk={renk} boyut={boyut} />
    </div>
  );
};

const S33: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik!;
  const baslar = [K(0, "66 percent") - 0.05, K(0, "41 percent") - 0.05];
  const cubuklar = g.cubuklar.map((c, i) => ({ ...c, etiket: i ? "Control groups" : "Fiber supplements", renk: i ? RENK.gri : RENK.yesil, bas: baslar[i] }));
  const a = eout(ilerle(t, 0.25, 0.6));
  const aAlt = eout(ilerle(t, K(0, "various kinds"), 0.6));
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ position: "absolute", left: 160, top: 130, height: 6, width: 200 * a, background: RENK.altin }} />
      <Baslik t={t} bas={0.3} metin={g.baslik.toUpperCase()} x={156} y={202} boyut={76} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 264, opacity: aAlt, fontFamily: INTER, fontWeight: 500, fontSize: 34, color: RENK.lacivert }}>{g.alt}</div>
      <CubukGrafik t={t} bas={1.0} cubuklar={cubuklar} x={300} y={500} w={1320} h={310} maks={70} />
      <PopHap t={t} bas={K(1, "Psyllium")} metin="PSYLLIUM: ONE OF THE TYPES" renk={RENK.altin} x={520} y={362} boyut={30} />
      <PopHap t={t} bas={K(1, "increased how often")} metin="CLEARLY MORE FREQUENT" renk={RENK.yesil} x={1130} y={362} boyut={30} />
      <div style={{ position: "absolute", left: 160, right: 160, top: 900, textAlign: "center", opacity: eout(ilerle(t, 1.2, 0.6)),
        fontFamily: INTER, fontWeight: 500, fontSize: 24, color: "#585862" }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S33;
