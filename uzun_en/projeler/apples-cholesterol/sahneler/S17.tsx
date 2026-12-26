// Sahne 17 — sonuç grafiği: her çubuk sayısı söylenince yükselir.
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, INTER, RENK, SP, eout, ilerle, kelimeZamani } from "../kutuphane";

const S17: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik!;
  const baslar = [K(0, "8 and a half"), K(1, "5 lower"), K(1, "12 lower")];
  const renkler = [RENK.yesil, RENK.koyuYesil, RENK.altin];
  const cubuklar = g.cubuklar.map((c, i) => ({ ...c, etiket: c.etiket.toUpperCase(), renk: renkler[i], bas: baslar[i] - 0.05 }));
  const a = eout(ilerle(t, 0.2, 0.6)), aAlt = eout(ilerle(t, K(0, "eight weeks"), 0.6)), aK = eout(ilerle(t, 1.0, 0.6));
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ position: "absolute", left: 160, top: 130, height: 6, width: 200 * a, background: RENK.altin }} />
      <Baslik t={t} bas={0.3} metin={g.baslik.toUpperCase().replace("MG/DL", "mg/dL")} x={156} y={204} boyut={80} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 268, opacity: aAlt, fontFamily: INTER, fontWeight: 600, fontSize: 34,
        color: RENK.lacivert }}>{g.alt}</div>
      <CubukGrafik t={t} bas={1.2} cubuklar={cubuklar} x={300} y={460} w={1320} h={340} maks={13} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 900, textAlign: "center", opacity: aK, fontFamily: INTER,
        fontWeight: 500, fontSize: 24, color: "#585862" }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S17;
