// Sahne 27 — İtalyan denemesi: bol su içenlerde taş daha az tekrarladı (grafik).
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, Hap, INTER, RENK, SP, eout, ilerle, kelimeZamani, pop, sol } from "../kutuphane";

const S27: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik!;
  const b = [K(1, "12 percent") - 0.05, K(1, "27 percent") - 0.05];
  const cubuklar = g.cubuklar.map((c, i) => ({ ...c, renk: i ? RENK.mercan : RENK.yesil, bas: b[i] }));
  const cipler = [
    { bas: K(0, "Italian"), metin: "ITALIAN TRIAL" },
    { bas: K(0, "199"), metin: "199 PEOPLE" },
    { bas: K(0, "first calcium"), metin: "FIRST CALCIUM STONE" },
    { bas: K(0, "five years"), metin: "5 YEARS" },
  ];
  const aAlt = eout(ilerle(t, K(1, "Stones came back") - 0.1, 0.5));
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ position: "absolute", left: 160, top: 150, height: 6, width: 200 * eout(ilerle(t, 0.2, 0.6)), background: RENK.altin }} />
      <Baslik t={t} bas={0.3} metin={g.baslik.toUpperCase()} x={156} y={222} boyut={72} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 290, display: "flex", gap: 18 }}>
        {cipler.map((c) => {
          const [sc, al] = pop(t, c.bas, 0.5);
          return <div key={c.metin} style={{ transform: `scale(${sc})`, opacity: al }}><Hap metin={c.metin} renk={RENK.altin} boyut={28} /></div>;
        })}
      </div>
      <div style={{ position: "absolute", left: 160, top: 388, opacity: aAlt, fontFamily: INTER, fontWeight: 500, fontSize: 32, color: RENK.lacivert }}>{g.alt}</div>
      {/* 199 kişi: her nokta bir katılımcı; çubuklar gelince solar */}
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: sol(t, K(1, "Stones came back") - 0.4) }}>
        {Array.from({ length: 199 }, (_, i) => (
          <circle key={i} cx={388 + (i % 25) * 47.7} cy={460 + Math.floor(i / 25) * 52} r={13} fill={RENK.lacivert}
            opacity={0.75 * eout(ilerle(t, K(0, "199") + i * 0.008, 0.3))} />
        ))}
      </svg>
      <CubukGrafik t={t} bas={K(1, "Stones came back")} cubuklar={cubuklar} x={300} y={520} w={1320} h={310} maks={30} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 918, textAlign: "center", opacity: eout(ilerle(t, 1.0, 0.6)),
        fontFamily: INTER, fontWeight: 500, fontSize: 24, color: "#585862" }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S27;
