// Sahne 39 — yıkama yöntemlerine göre ortanca azalma (çubuk grafik).
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, INTER, Not, RENK, SP, eout, ilerle, kelimeZamani } from "../kutuphane";

const S39: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik ?? { baslik: "", alt: "", cubuklar: [], kaynak: "" };
  const ifadeler = ["30 percent", "34 percent", "51 percent", "54 percent"];
  const renkler = [RENK.gri, RENK.altin, RENK.yesil, RENK.koyuYesil];
  const cubuklar = g.cubuklar.map((c, i) => ({ ...c, renk: renkler[i], bas: K(0, ifadeler[i]) - 0.05 }));
  const aK = eout(ilerle(t, 1.0, 0.6));
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <Baslik t={t} bas={0.2} metin={g.baslik.toUpperCase()} x={960} y={190} boyut={80} hiza="orta" renk={RENK.koyuYesil} />
      <Not t={t} bas={0.5} metin={g.alt ?? ""} x={960} y={252} boyut={34} hiza="orta" />
      <CubukGrafik t={t} bas={0.8} cubuklar={cubuklar} x={280} y={420} w={1360} h={400} maks={62} />
      <div style={{ position: "absolute", left: 160, right: 160, top: 904, opacity: aK, textAlign: "center",
        fontFamily: INTER, fontWeight: 500, fontSize: 24, color: "#585862" }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S39;
