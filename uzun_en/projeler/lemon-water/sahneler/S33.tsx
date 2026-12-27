// Sahne 33 — grafik: iki yılda taş tekrarı (%21 ve %31); fark kesin değil.
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, INTER, Not, RENK, SP, eout, ilerle, kelimeZamani, pop } from "../kutuphane";

const S33: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik ?? { baslik: "", alt: "", cubuklar: [], kaynak: "" };
  const baslar = [K(0, "21 percent"), K(0, "31 percent")];
  const cubuklar = g.cubuklar.map((c, i) => ({ ...c, renk: i ? RENK.gri : RENK.koyuYesil, bas: baslar[i] - 0.05 }));
  const a = eout(ilerle(t, 0.2, 0.6));
  const [sc, al] = pop(t, K(1, "too uncertain"), 0.55);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ position: "absolute", left: 160, top: 150, height: 6, width: 200 * a, background: RENK.altin }} />
      <Baslik t={t} bas={0.3} metin={g.baslik.toUpperCase()} x={156} y={222} boyut={80} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(0, "two years")} metin="Stones returned within two years" x={160} y={284} />
      <CubukGrafik t={t} bas={0.8} cubuklar={cubuklar} x={300} y={500} w={1320} h={320} maks={38} />
      <div style={{ position: "absolute", left: 960, top: 360, transform: `translate(-50%, 0) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
        background: RENK.kagitAcik, border: `4px solid ${RENK.mercan}`, borderRadius: 999, padding: "10px 34px", fontFamily: INTER,
        fontWeight: 800, fontSize: 30, color: RENK.lacivert }}>NOT STATISTICALLY SIGNIFICANT · could be chance</div>
      <div style={{ position: "absolute", left: 160, right: 160, top: 908, textAlign: "center", opacity: eout(ilerle(t, 1.2, 0.6)),
        fontFamily: INTER, fontWeight: 500, fontSize: 24, color: "#585862" }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S33;
