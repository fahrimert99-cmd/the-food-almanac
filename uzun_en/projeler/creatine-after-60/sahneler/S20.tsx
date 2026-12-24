// Sahne 20 — bacak gücü kazanımı: dört grup, her çubuk sayısı söylendiğinde yükselir.
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, INTER, RENK, SP, eout, ilerle, kelimeZamani } from "../kutuphane";

const S20: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik!;
  const ifadeler = ["2 percent", "4 percent", "15 percent", "20 percent"];
  const renkler = [RENK.gri, RENK.altin, RENK.koyuYesil, RENK.mercan];  // S19'daki grup renkleri
  const cubuklar = g.cubuklar.map((c, i) => ({ ...c, renk: renkler[i], bas: K(1, ifadeler[i]) - 0.05 }));
  const a = eout(ilerle(t, 0.2, 0.6));
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ position: "absolute", left: 160, top: 110, height: 6, width: 200 * a, background: RENK.altin }} />
      <Baslik t={t} bas={0.2} metin={g.baslik.toUpperCase()} x={156} y={186} boyut={80} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 250, opacity: eout(ilerle(t, K(0, "leg strength"), 0.5)), fontFamily: INTER,
        fontWeight: 500, fontSize: 34, color: RENK.lacivert }}>{g.alt}</div>
      <CubukGrafik t={t} bas={K(0, "leg strength")} cubuklar={cubuklar} x={240} y={420} w={1440} h={390} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 908, textAlign: "center", opacity: a, fontFamily: INTER,
        fontWeight: 500, fontSize: 24, color: "#585862" }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S20;
