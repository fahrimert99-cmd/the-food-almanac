// Sahne 19 — gözlemsel bağlantılar: iki çubuk, her biri kendi yüzdesi söylenince yükselir.
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, INTER, RENK, SP, eout, ilerle, kelimeZamani, pop } from "../kutuphane";

const S19: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik ?? { baslik: "", alt: "", cubuklar: [], kaynak: "" };
  const baslar = [K(0, "35 percent") - 0.05, K(1, "75 percent") - 0.05];
  const cubuklar = g.cubuklar.map((c, i) => ({ ...c, renk: i ? RENK.koyuYesil : RENK.yesil, bas: baslar[i] }));
  const a = eout(ilerle(t, 0.25, 0.6));
  // karşılaştırma tabanları, ilgili çubuğun altında
  const tabanlar = [
    { metin: "vs. periods without cherries", x: 630, bas: K(0, "without them") },
    { metin: "vs. neither one", x: 1290, bas: K(1, "neither one") },
  ];
  const [sm, am] = pop(t, K(1, "common gout medicine"), 0.5);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ position: "absolute", left: 160, top: 130, height: 6, width: 200 * a, background: RENK.altin }} />
      <Baslik t={t} bas={0.3} metin={g.baslik.toUpperCase()} x={156} y={205} boyut={80} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 268, opacity: a, fontFamily: INTER, fontWeight: 600, fontSize: 34, color: RENK.lacivert }}>{g.alt}</div>
      <CubukGrafik t={t} bas={1.2} cubuklar={cubuklar} x={300} y={430} w={1320} h={340} maks={95} />
      {tabanlar.map((o) => (
        <div key={o.metin} style={{ position: "absolute", left: o.x, top: 838, transform: "translateX(-50%)", opacity: eout(ilerle(t, o.bas, 0.5)),
          whiteSpace: "nowrap", fontFamily: INTER, fontWeight: 600, fontSize: 28, color: RENK.gri }}>{o.metin}</div>
      ))}
      <div style={{ position: "absolute", left: 1290, top: 340, transform: `translateX(-50%) scale(${sm})`, opacity: am, whiteSpace: "nowrap",
        background: RENK.kagitAcik, border: `3px solid ${RENK.altin}`, borderRadius: 999, padding: "8px 24px", fontFamily: INTER,
        fontWeight: 800, fontSize: 24, letterSpacing: 1.5, color: RENK.murekkep }}>ALLOPURINOL = GOUT MEDICINE</div>
      <div style={{ position: "absolute", left: 160, right: 160, top: 906, opacity: a, textAlign: "center", fontFamily: INTER, fontWeight: 500,
        fontSize: 24, color: RENK.gri }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S19;
