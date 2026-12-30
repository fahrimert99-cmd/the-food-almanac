// Sahne 17 — sonuçlar yan yana (görselsiz çubuk grafik, meta.grafik).
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, INTER, RENK, SP, eout, ilerle, kelimeZamani, pop } from "../kutuphane";

const S17: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik!;
  const bas = [K(0, "results"), K(0, "side by side"), K(0, "side by side") + 0.5];
  const cubuklar = g.cubuklar.map((c, i) => ({ ...c, renk: i === 1 ? RENK.koyuYesil : RENK.yesil, bas: bas[i] }));
  const aAlt = eout(ilerle(t, K(1, "All three"), 0.5));
  const [sc, al] = pop(t, K(1, "larger pistachio"), 0.5);
  const aK = eout(ilerle(t, K(1, "had none"), 0.5));
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ position: "absolute", left: 160, top: 130, height: 6, width: 200 * eout(ilerle(t, 0.2, 0.6)), background: RENK.altin }} />
      <Baslik t={t} bas={0.25} metin={g.baslik.toUpperCase()} x={156} y={204} boyut={80} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 268, opacity: aAlt, fontFamily: INTER, fontWeight: 500, fontSize: 34,
        color: RENK.lacivert }}>{g.alt}</div>
      <div style={{ position: "absolute", left: 160, top: 330, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%",
        background: RENK.kagitAcik, border: `3px solid ${RENK.yesil}`, borderRadius: 999, padding: "8px 26px", fontFamily: INTER,
        fontWeight: 800, fontSize: 24, letterSpacing: 2, color: RENK.koyuYesil }}>LARGER PORTION VS NO PISTACHIOS</div>
      <CubukGrafik t={t} bas={bas[0]} cubuklar={cubuklar} x={300} y={500} w={1320} h={320} />
      <div style={{ position: "absolute", left: 160, right: 160, top: 900, opacity: aK, textAlign: "center", fontFamily: INTER,
        fontWeight: 500, fontSize: 24, color: "#585862" }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};
export default S17;
