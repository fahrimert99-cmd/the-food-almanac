// Sahne 33 — 2025 kadın çalışması: sağlıklı beslenme puanları ve daha düşük risk (meta.grafik).
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, INTER, RENK, SP, eout, ilerle, kelimeZamani, pop } from "../kutuphane";

const S33: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik!;
  const tSag = K(0, "healthy eating patterns"), tDash = K(1, "dash"), tBp = K(1, "blood pressure");
  const tGrup = K(1, "top group"), tPct = K(1, "23 percent");
  // diğer puanlar 1. cümlede, DASH sayısı söylenince yükselir
  const cubuklar = g.cubuklar.map((c, i) => ({ ...c, renk: i === 0 ? RENK.koyuYesil : "#8DA57F", bas: i === 0 ? tPct - 0.1 : tSag + (i - 1) * 0.35 }));
  const aA = eout(ilerle(t, 0.6, 0.6));
  const rozet = (bas: number, metin: string, renk: string) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ transform: `scale(${sc})`, opacity: al, background: RENK.kagitAcik, border: `3px solid ${renk}`, borderRadius: 999,
        padding: "8px 24px", fontFamily: INTER, fontWeight: 800, fontSize: 26, letterSpacing: 1.5, color: RENK.murekkep, whiteSpace: "nowrap" }}>{metin}</div>
    );
  };
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ position: "absolute", left: 160, top: 140, height: 6, width: 200 * eout(ilerle(t, 0.2, 0.6)), background: RENK.altin }} />
      <Baslik t={t} bas={0.3} metin={g.baslik.toUpperCase()} x={156} y={214} boyut={80} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 276, opacity: aA, fontFamily: INTER, fontWeight: 500, fontSize: 34, color: RENK.lacivert }}>{g.alt}</div>
      <div style={{ position: "absolute", left: 160, top: 346, display: "flex", gap: 20 }}>
        {rozet(tDash, "DASH DIET", RENK.koyuYesil)}
        {rozet(tBp - 0.3, "FOR BLOOD PRESSURE", RENK.altin)}
        {rozet(tGrup, "TOP VS. BOTTOM GROUP", RENK.lacivert)}
      </div>
      {/* DASH sayısı söylenene kadar boş yuva */}
      <div style={{ position: "absolute", left: 320, top: 570, width: 200, height: 250, boxSizing: "border-box",
        border: `4px dashed ${RENK.koyuYesil}`, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center",
        opacity: eout(ilerle(t, tDash, 0.4)) * (1 - ilerle(t, tPct - 0.2, 0.3)), fontFamily: INTER, fontWeight: 800, fontSize: 32,
        color: RENK.koyuYesil }}>DASH?</div>
      <CubukGrafik t={t} bas={tSag} cubuklar={cubuklar} x={240} y={540} w={1440} h={280} maks={25} />
      <div style={{ position: "absolute", left: 160, right: 160, top: 906, opacity: aA, textAlign: "center", fontFamily: INTER,
        fontWeight: 500, fontSize: 24, color: "#585862" }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S33;
