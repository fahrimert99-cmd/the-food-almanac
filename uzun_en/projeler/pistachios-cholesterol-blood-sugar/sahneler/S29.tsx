// Sahne 29 — grafik: beyaz ekmeğe fıstık eklenince glikoz yanıtı (ekmek tek = 100).
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, INTER, RENK, SP, eout, ilerle, kelimeZamani, pop } from "../kutuphane";

const GX = 300, GY = 470, GW = 1320, GH = 340;

const S29: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik ?? { baslik: "", alt: "", cubuklar: [], kaynak: "" };
  // sıra: ekmek, 1 oz, 2 oz, 3 oz. 3 oz anlatılmıyor; soluk renkle en sonda gelir
  const baslar = [K(0, "bread alone"), K(1, "single ounce"), K(0, "2 ounces"), K(1, "difference") + 0.1];
  const renkler = [RENK.lacivert, "#9A968C", RENK.yesil, "#A9BF9E"];
  const cubuklar = g.cubuklar.map((c, i) => ({ ...c, bas: baslar[i], renk: renkler[i] }));
  const a = eout(ilerle(t, 0.2, 0.6));
  const [sc, al] = pop(t, K(1, "no clear"), 0.5);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ position: "absolute", left: 160, top: 150, height: 6, width: 200 * a, background: RENK.altin }} />
      <Baslik t={t} bas={0.2} metin={g.baslik.toUpperCase()} x={156} y={222} boyut={76} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 284, opacity: a, fontFamily: INTER, fontWeight: 500, fontSize: 34,
        color: RENK.lacivert }}>{g.alt}</div>
      <CubukGrafik t={t} bas={baslar[0]} cubuklar={cubuklar} x={GX} y={GY} w={GW} h={GH} maks={112} />
      {/* 1 oz çubuğunun üstünde not */}
      <div style={{ position: "absolute", left: GX + (GW / 4) * 1.5, top: 362, transform: `translateX(-50%) scale(${sc})`, opacity: al,
        whiteSpace: "nowrap", background: RENK.kagitAcik, border: `3px solid #7A766C`, borderRadius: 999, padding: "6px 22px",
        fontFamily: INTER, fontWeight: 800, fontSize: 24, letterSpacing: 1.5, color: RENK.lacivert }}>NO CLEAR DIFFERENCE</div>
      <div style={{ position: "absolute", left: 160, right: 160, top: 905, opacity: a, textAlign: "center", fontFamily: INTER,
        fontWeight: 500, fontSize: 24, color: "#585862" }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S29;
