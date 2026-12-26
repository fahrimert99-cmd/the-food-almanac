// Sahne 13 — grafik: haftalar içinde üst sayıdaki artış, kafein ve kahve.
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, Hap, INTER, RENK, SP, eout, ilerle, kelimeZamani, pop, sol } from "../kutuphane";

// ortalanmış, yaylanarak gelen hap (x,y = merkez)
const H: React.FC<{ t: number; bas: number; bitis?: number; metin: string; x: number; y: number; renk?: string }> = ({
  t, bas, bitis = 1e9, metin, x, y, renk = RENK.altin,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al * sol(t, bitis) }}>
      <Hap metin={metin} renk={renk} boyut={32} />
    </div>
  );
};

const S13: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik!;
  const baslar = [K(0, "four points") - 0.3, K(1, "one point") - 0.3];
  const cubuklar = g.cubuklar.map((c, i) => ({ ...c, renk: i ? RENK.koyuYesil : RENK.altin, bas: baslar[i] }));
  const a = eout(ilerle(t, 0.2, 0.6));
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ position: "absolute", left: 160, top: 150, height: 6, width: 200 * a, background: RENK.altin }} />
      <Baslik t={t} bas={0.25} metin={g.baslik.toUpperCase()} x={156} y={222} boyut={72} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 284, opacity: a, fontFamily: INTER, fontWeight: 500, fontSize: 34, color: RENK.lacivert }}>{g.alt}</div>
      <CubukGrafik t={t} bas={1} cubuklar={cubuklar} x={300} y={440} w={1320} h={350} maks={6} />
      <H t={t} bas={K(1, "large daily")} metin="≈ 3 CUPS A DAY" x={1290} y={560} />
      <H t={t} bas={K(2, "mixed adults")} metin="MIXED ADULTS" x={700} y={385} />
      <H t={t} bas={K(2, "head to head")} metin="NOT TESTED HEAD TO HEAD" x={1220} y={385} />
      <div style={{ position: "absolute", left: 160, right: 160, top: 900, opacity: eout(ilerle(t, 1, 0.6)), textAlign: "center",
        fontFamily: INTER, fontWeight: 500, fontSize: 24, color: RENK.gri }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S13;
