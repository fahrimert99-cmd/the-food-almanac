// Sahne 30 — grafik: alkolden sonra saatte fazladan solunum kesintisi (Kolla 2018).
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, INTER, RENK, SP, eout, ilerle, kelimeZamani, pop } from "../kutuphane";

const S30: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik!;
  const baslar = [K(0, "about two") - 0.05, K(1, "about seven") - 0.05];
  const cubuklar = g.cubuklar.map((c, i) => ({ ...c, renk: i ? RENK.mercan : RENK.yesil, bas: baslar[i] }));
  const aCizgi = eout(ilerle(t, 0.2, 0.6));
  const aAlt = eout(ilerle(t, K(0, "alcohol added"), 0.6));
  const hap = [
    { bas: K(0, "14 trials"), metin: "14 TRIALS" },
    { bas: K(0, "422"), metin: "422 PEOPLE" },
  ];
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ position: "absolute", left: 160, top: 130, height: 6, width: 200 * aCizgi, background: RENK.altin }} />
      <Baslik t={t} bas={0.3} metin={g.baslik.toUpperCase()} x={156} y={205} boyut={80} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 268, opacity: aAlt, fontFamily: INTER, fontWeight: 500, fontSize: 34, color: RENK.lacivert }}>{g.alt}</div>
      <div style={{ position: "absolute", left: 160, top: 335, display: "flex", gap: 16 }}>
        {hap.map((h) => {
          const [sc, al] = pop(t, h.bas, 0.5);
          return (
            <div key={h.metin} style={{ transform: `scale(${sc})`, opacity: al, background: RENK.lacivert, color: "#fff", borderRadius: 999,
              padding: "9px 26px", fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 1.5 }}>{h.metin}</div>
          );
        })}
      </div>
      <CubukGrafik t={t} bas={1.5} cubuklar={cubuklar} x={300} y={500} w={1320} h={320} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 910, textAlign: "center", opacity: eout(ilerle(t, 1.0, 0.6)),
        fontFamily: INTER, fontWeight: 500, fontSize: 24, color: "#585862" }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S30;
