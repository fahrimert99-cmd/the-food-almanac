// Sahne 13 — kontrole göre ortalama düşüş (meta.grafik); her çubuk sayısı söylenince yükselir.
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, INTER, RENK, SP, eout, ilerle, kelimeZamani, pop } from "../kutuphane";

const GX = 300, GY = 440, GW = 1320, GH = 320;

const S13: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik!;
  const baslar = [K(0, "13"), K(1, "15"), K(2, "fell about 5")];
  const cubuklar = g.cubuklar.map((c, i) => ({ ...c, renk: i === 1 ? RENK.koyuYesil : RENK.yesil, bas: baslar[i] - 0.05 }));
  const a = eout(ilerle(t, 0.25, 0.6));
  const not = (bas: number, i: number, metin: string) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: GX + (GW / 3) * (i + 0.5), top: 838, transform: `translate(-50%,0) scale(${sc})`, opacity: al,
        whiteSpace: "nowrap", background: RENK.kagitAcik, border: `3px solid ${RENK.altin}`, borderRadius: 999, padding: "5px 22px",
        fontFamily: INTER, fontWeight: 700, fontSize: 24, color: RENK.lacivert }}>{metin}</div>
    );
  };
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ position: "absolute", left: 160, top: 150, height: 6, width: 200 * a, background: RENK.altin }} />
      <Baslik t={t} bas={0.3} metin={g.baslik.toUpperCase()} x={156} y={222} boyut={72} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 284, opacity: eout(ilerle(t, K(0, "control"), 0.5)), fontFamily: INTER,
        fontWeight: 500, fontSize: 34, color: RENK.lacivert }}>{g.alt}</div>
      <CubukGrafik t={t} bas={cubuklar[0].bas} cubuklar={cubuklar} x={GX} y={GY} w={GW} h={GH} maks={17} />
      {not(K(1, "all the harmful"), 1, "all harmful kinds together")}
      {not(K(2, "particle marker"), 2, "a related particle marker")}
      <div style={{ position: "absolute", left: 0, right: 0, top: 905, textAlign: "center", opacity: eout(ilerle(t, 1, 0.6)),
        fontFamily: INTER, fontWeight: 500, fontSize: 24, color: "#585862" }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S13;
