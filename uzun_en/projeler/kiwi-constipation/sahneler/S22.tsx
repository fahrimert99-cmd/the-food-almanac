// Sahne 22 — grafik: haftalık ek dışkılama (solda), sağda ıkınma ve okuma uyarısı.
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, INTER, Liste, RENK, SP, eout, ilerle, kelimeZamani } from "../kutuphane";

const S22: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik ?? { baslik: "", alt: "", cubuklar: [], kaynak: "" };
  const baslar = [K(0, "1.7"), K(0, "0.9")];
  const cubuklar = g.cubuklar.map((c, i) => ({ ...c, renk: i ? RENK.altin : RENK.koyuYesil, bas: baslar[i] - 0.1 }));
  const a = eout(ilerle(t, 0.2, 0.6));
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ position: "absolute", left: 160, top: 150, height: 6, width: 200 * a, background: RENK.altin }} />
      <Baslik t={t} bas={0.3} metin={g.baslik.toUpperCase()} x={156} y={222} boyut={80} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 284, opacity: a, fontFamily: INTER, fontWeight: 500, fontSize: 34, color: RENK.lacivert }}>{g.alt}</div>
      <CubukGrafik t={t} bas={1.0} cubuklar={cubuklar} x={180} y={480} w={900} h={320} maks={1.9} />
      <Liste t={t} x={1200} y={490} aralik={150} boyut={32} genislik={620} isaret="nokta" ogeler={[
        { bas: K(1, "Straining"), metin: "STRAINING EASED MORE WITH KIWI" },
        { bas: K(2, "changes from"), metin: "CHANGE FROM EACH STARTING POINT", renk: RENK.altin },
        { bas: K(2, "not a comparison"), metin: "NOT COMPARED WITH DOING NOTHING", renk: RENK.mercan },
      ]} />
      <div style={{ position: "absolute", left: 160, right: 160, top: 900, textAlign: "center", opacity: eout(ilerle(t, 1.2, 0.6)),
        fontFamily: INTER, fontWeight: 500, fontSize: 24, color: RENK.gri }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S22;
