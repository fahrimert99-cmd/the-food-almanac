import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, INTER, RENK, SP, VurguRozet, eout, ilerle, kelimeZamani } from "../kutuphane";

// Grafik: paketli dilim ve sade fırın hindi (2 oz)
const S34: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik!;
  const bas = [K(1, "packaged"), K(0, "56")];
  bas[0] = 0.5; // 509 mg önceki sahnede söylendi; karşılaştırma çubuğu baştan gelir
  const a = eout(ilerle(t, 0.2, 0.6));
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ position: "absolute", left: 160, top: 140, height: 6, width: 200 * a, background: RENK.altin }} />
      <Baslik t={t} bas={0.2} metin={g.baslik.toUpperCase()} x={156} y={212} boyut={80} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 274, opacity: a, fontFamily: INTER, fontWeight: 500, fontSize: 34,
        color: RENK.lacivert }}>{g.alt}</div>
      <CubukGrafik t={t} bas={0.5} x={180} y={450} w={1100} h={360} maks={560}
        cubuklar={g.cubuklar.map((c, i) => ({ ...c, bas: bas[i], renk: i ? RENK.yesil : RENK.mercan }))} />
      <VurguRozet t={t} bas={K(1, "9 times")} vurgu="≈ 9×" not="less sodium than the packaged slices" x={1580} y={500} genislik={460}
        boyut={150} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 180, width: 1100, top: 900, textAlign: "center", opacity: a, fontFamily: INTER,
        fontWeight: 500, fontSize: 24, color: RENK.gri }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S34;
