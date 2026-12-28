// Sahne 23 — grafik: altı ay sonunda plaseboya göre düşüş.
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, eout, Hap, ilerle, INTER, kelimeZamani, pop, RENK, SP } from "../kutuphane";

const S23: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik!;
  const baslar = [K(0, "10 points") - 0.05, K(0, "7 points") - 0.05];
  const cubuklar = g.cubuklar.map((c, i) => ({ ...c, renk: i ? RENK.koyuYesil : RENK.yesil, bas: baslar[i] }));
  const a = eout(ilerle(t, 0.2, 0.6));
  const [sc, al] = pop(t, K(0, "six months"), 0.5);
  const [sp, ap] = pop(t, K(0, "placebo"), 0.5);
  const hap = (renk: string): React.CSSProperties => ({ position: "absolute", background: "#FCF8EC", border: `3px solid ${renk}`, borderRadius: 999,
    padding: "10px 30px", fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 2, color: RENK.lacivert, whiteSpace: "nowrap" });
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ position: "absolute", left: 160, top: 130, height: 6, width: 200 * a, background: RENK.altin }} />
      <Baslik t={t} bas={0.2} metin={g.baslik.toUpperCase()} x={156} y={205} boyut={80} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 265, opacity: a, fontFamily: INTER, fontWeight: 500, fontSize: 34, color: RENK.lacivert }}>{g.alt}</div>
      <div style={{ ...hap(RENK.altin), left: 160, top: 335, opacity: al, transform: `scale(${sc})` }}>AFTER 6 MONTHS</div>
      <div style={{ ...hap(RENK.yesil), left: 540, top: 335, opacity: ap, transform: `scale(${sp})` }}>VS. PLACEBO</div>
      <CubukGrafik t={t} bas={baslar[0]} cubuklar={cubuklar} x={300} y={500} w={1320} h={320} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 908, textAlign: "center", opacity: eout(ilerle(t, 1.0, 0.6)),
        fontFamily: INTER, fontWeight: 500, fontSize: 24, color: "#585862" }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S23;
