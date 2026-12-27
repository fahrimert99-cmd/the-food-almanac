// Sahne 20 — grafik: tereyağı yerine başka yağlar, LDL düşüşü.
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, Hap, INTER, RENK, SP, eout, ilerle, kelimeZamani, pop } from "../kutuphane";

const S20: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik ?? { baslik: "", alt: "", cubuklar: [], kaynak: "" };
  const cubuklar = g.cubuklar.map((c, i) => ({ ...c, renk: i ? RENK.yesil : RENK.koyuYesil, bas: i ? K(0, "9 to") : K(0, "16") }));
  const aBas = eout(ilerle(t, 0.25, 0.6));
  const aAlt = eout(ilerle(t, K(0, "tenth"), 0.6));
  const haplar = [
    { bas: K(0, "butter"), x: 160, metin: "COMPARED WITH BUTTER", renk: RENK.mercan },
    { bas: K(1, "several plant"), x: 1000, metin: "PLANT OILS", renk: RENK.yesil },
    { bas: K(1, "beef fat"), x: 1360, metin: "BEEF FAT", renk: RENK.altin },
  ];
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ position: "absolute", left: 160, top: 130, height: 6, width: 200 * aBas, background: RENK.altin }} />
      <Baslik t={t} bas={0.2} metin={g.baslik.toUpperCase()} x={156} y={205} boyut={80} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 268, opacity: aAlt, fontFamily: INTER, fontWeight: 500, fontSize: 34,
        color: RENK.lacivert }}>{g.alt}</div>
      {haplar.map((h) => {
        const [sc, al] = pop(t, h.bas, 0.5);
        return (
          <div key={h.metin} style={{ position: "absolute", left: h.x, top: 336, transform: `scale(${sc})`, opacity: al }}>
            <Hap metin={h.metin} renk={h.renk} />
          </div>
        );
      })}
      <CubukGrafik t={t} bas={K(0, "lowered")} cubuklar={cubuklar} x={300} y={500} w={1320} h={310} maks={18} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 900, textAlign: "center", opacity: eout(ilerle(t, 1.0, 0.6)),
        fontFamily: INTER, fontWeight: 500, fontSize: 24, color: RENK.gri }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S20;
