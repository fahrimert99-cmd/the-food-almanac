// Sahne 19 — ortalama TSH: aç 1.1, yatarken 2.2, kahvaltıyla 2.9 (her çubuk sayısı söylenince yükselir).
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, INTER, RENK, SP, eout, ilerle, kelimeZamani } from "../kutuphane";

const S19: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), g = s.meta.grafik!;
  const baslar = [K(0, "1.1"), K(1, "2.2"), K(1, "2.9")];
  const renkler = [RENK.yesil, RENK.altin, RENK.mercan];
  const cubuklar = g.cubuklar.map((c, i) => ({ ...c, renk: renkler[i], bas: baslar[i] - 0.05 }));
  const a = eout(ilerle(t, 0.2, 0.6)), aK = eout(ilerle(t, 1.0, 0.6));
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ position: "absolute", left: 160, top: 140, height: 6, width: 200 * a, background: RENK.altin }} />
      <Baslik t={t} bas={K(0, "Average")} metin={g.baslik.toUpperCase()} x={156} y={220} boyut={80} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 284, opacity: eout(ilerle(t, 0.7, 0.6)), fontFamily: INTER, fontWeight: 500,
        fontSize: 34, color: RENK.lacivert }}>{g.alt}</div>
      <CubukGrafik t={t} bas={cubuklar[0].bas} cubuklar={cubuklar} x={300} y={450} w={1320} h={360} maks={3.3} />
      <div style={{ position: "absolute", left: 160, right: 160, top: 900, textAlign: "center", opacity: aK, fontFamily: INTER,
        fontWeight: 500, fontSize: 24, color: "#585862" }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S19;
