// Sahne 16 — grafik: iki derleme çubuğu; İspanya çubuğu sonraki sahneye kadar soru işareti.
import React from "react";
import { AbsoluteFill, ANTON, Baslik, CubukGrafik, INTER, RENK, SP, eout, ilerle, kelimeZamani, pop } from "../kutuphane";

const GX = 300, GY = 510, GW = 1320, GH = 300;

const S16: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik!;
  const tYasli = K(0, "older adults"), tIsp = K(1, "Spain");
  const cubuklar = g.cubuklar.map((c, i) => ({ ...c, renk: i === 1 ? RENK.koyuYesil : RENK.yesil, bas: i === 2 ? 999 : 0.5 + i * 0.35 }));
  const a = eout(ilerle(t, 0.2, 0.6));
  const aI = eout(ilerle(t, tIsp, 0.6));
  const x3 = GX + (GW / 3) * 2.5;
  const haplar = [
    { bas: K(1, "3,454"), metin: "3,454 OLDER PEOPLE" },
    { bas: K(1, "high risk"), metin: "HIGH HEART-DISEASE RISK" },
    { bas: K(1, "none of whom"), metin: "NO DIABETES AT START" },
  ];
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ position: "absolute", left: 160, top: 120, height: 6, width: 200 * a, background: RENK.altin }} />
      <Baslik t={t} bas={0.2} metin={g.baslik.toUpperCase()} x={156} y={192} boyut={76} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 254, opacity: a, fontFamily: INTER, fontWeight: 500, fontSize: 34, color: RENK.lacivert }}>{g.alt}</div>
      <div style={{ position: "absolute", left: 160, top: 320, display: "flex", gap: 22 }}>
        {haplar.map((h) => {
          const [sc, al] = pop(t, h.bas, 0.5);
          return (
            <div key={h.metin} style={{ transform: `scale(${sc})`, opacity: al, whiteSpace: "nowrap", background: RENK.kagitAcik,
              border: `3px solid ${RENK.altin}`, borderRadius: 999, padding: "10px 28px", fontFamily: INTER, fontWeight: 800, fontSize: 28,
              color: RENK.lacivert }}>{h.metin}</div>
          );
        })}
      </div>
      <CubukGrafik t={t} bas={0.5} cubuklar={cubuklar} x={GX} y={GY} w={GW} h={GH} maks={46} />
      <div style={{ position: "absolute", left: x3 - 110, top: GY + 30, width: 220, height: GH - 30, boxSizing: "border-box", opacity: aI,
        border: `5px dashed ${RENK.altin}`, borderBottom: "none", borderRadius: "14px 14px 0 0", display: "flex", alignItems: "center",
        justifyContent: "center", fontFamily: ANTON, fontSize: 130, color: RENK.altin }}>?</div>
      <div style={{ position: "absolute", left: x3, top: GY + GH + 18, transform: "translateX(-50%)", opacity: eout(ilerle(t, tYasli, 0.4)),
        whiteSpace: "nowrap", fontFamily: INTER, fontWeight: 800, fontSize: 32, color: RENK.lacivert }}>{g.cubuklar[2].etiket}</div>
      <div style={{ position: "absolute", left: 160, right: 160, top: 900, opacity: a, textAlign: "center", fontFamily: INTER, fontWeight: 500,
        fontSize: 24, color: RENK.gri }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S16;
