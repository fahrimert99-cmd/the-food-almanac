// Sahne 14 — sonuçlar: üç çubuk (meta.grafik), her biri sayısı söylenirken yükselir.
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, INTER, RENK, SP, eout, ilerle, kelimeZamani } from "../kutuphane";

const S14: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik!;
  const baslar = [K(0, "14 percent"), K(0, "13 percent"), K(0, "12 percent")];
  const cubuklar = g.cubuklar.map((c, i) => ({ ...c, renk: i === 0 ? RENK.koyuYesil : RENK.yesil, bas: baslar[i] - 0.1 }));
  const a = eout(ilerle(t, 0.2, 0.6));
  const adlar = [
    { bas: K(0, "strokes"), metin: "strokes" },
    { bas: K(0, "major heart"), metin: "major heart and circulation events" },
    { bas: K(0, "deaths"), metin: "deaths from any cause" },
  ];
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ position: "absolute", left: 160, top: 150, height: 6, width: 200 * a, background: RENK.altin }} />
      <Baslik t={t} bas={0.2} metin={g.baslik.toUpperCase()} x={156} y={222} boyut={80} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 284, opacity: a, fontFamily: INTER, fontWeight: 500, fontSize: 34,
        color: RENK.lacivert }}>{g.alt}</div>
      <CubukGrafik t={t} bas={0.7} cubuklar={cubuklar} x={300} y={460} w={1320} h={330} maks={16} />
      {adlar.map((o, i) => i > 0 && (
        <div key={i} style={{ position: "absolute", left: 300 + 440 * (i + 0.5) - 210, width: 420, top: 852, textAlign: "center",
          opacity: eout(ilerle(t, o.bas, 0.4)), fontFamily: INTER, fontWeight: 600, fontSize: 24, color: RENK.gri }}>{o.metin}</div>
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 908, textAlign: "center", opacity: eout(ilerle(t, 0.9, 0.6)),
        fontFamily: INTER, fontWeight: 500, fontSize: 24, color: "#585862" }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S14;
