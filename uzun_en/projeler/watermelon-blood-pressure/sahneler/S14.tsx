import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, INTER, RENK, SP, eout, ilerle, kelimeZamani, pop } from "../kutuphane";

const S14: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik ?? { baslik: "", alt: "", cubuklar: [], kaynak: "" };
  const baslar = [0.9, K(0, "10 points") - 0.1];
  const cubuklar = g.cubuklar.map((c, i) => ({ ...c, bas: baslar[i], renk: i ? RENK.koyuYesil : RENK.yesil }));
  const a = eout(ilerle(t, 0.25, 0.6));
  const aK = eout(ilerle(t, 1.2, 0.6));
  const [sy, ay] = pop(t, K(1, "authors concluded"), 0.5);
  const [sb, ab] = pop(t, K(1, "better than"), 0.5);
  const [sc1, ac1] = pop(t, K(1, "citrulline or"), 0.5);
  const [sc2, ac2] = pop(t, K(1, "watermelon alone"), 0.5);
  const hap = (sc: number, al: number, metin: string, renk: string, dolu = false) => (
    <div style={{ transform: `scale(${sc})`, opacity: al, whiteSpace: "nowrap", borderRadius: 999, padding: "10px 20px",
      border: `3px solid ${renk}`, background: dolu ? renk : RENK.kagitAcik, color: dolu ? "#fff" : RENK.murekkep,
      fontFamily: INTER, fontWeight: 800, fontSize: 26 }}>{metin}</div>
  );
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ position: "absolute", left: 160, top: 132, height: 6, width: 200 * a, background: RENK.altin }} />
      <Baslik t={t} bas={0.3} metin={g.baslik.toUpperCase()} x={156} y={200} boyut={76} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 258, opacity: a, fontFamily: INTER, fontWeight: 500, fontSize: 32,
        color: RENK.lacivert }}>{g.alt}</div>
      <div style={{ position: "absolute", left: 160, top: 320, display: "flex", alignItems: "center", gap: 12 }}>
        {hap(sy, ay, "AUTHORS' CONCLUSION", RENK.altin, true)}
        {hap(sb, ab, "COMBINATION WORKED BETTER THAN", RENK.koyuYesil)}
        {hap(sc1, ac1, "CITRULLINE ALONE", RENK.mercan)}
        {hap(sc2, ac2, "WATERMELON ALONE", RENK.mercan)}
      </div>
      <CubukGrafik t={t} bas={0.9} cubuklar={cubuklar} x={360} y={510} w={1200} h={310} maks={11.5} />
      <div style={{ position: "absolute", left: 160, right: 160, top: 905, opacity: aK, textAlign: "center", fontFamily: INTER,
        fontWeight: 500, fontSize: 24, color: RENK.gri }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S14;
