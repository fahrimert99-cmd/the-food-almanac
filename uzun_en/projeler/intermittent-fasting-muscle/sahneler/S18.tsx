// Sahne 18 — grafik: yeme penceresi ile yüz yüze kalori kısıtlama karşılaştırması.
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, INTER, RENK, SP, eout, ilerle, kelimeZamani, pop } from "../kutuphane";

const GX = 240, GW = 1440, GY = 480, GH = 340;

const S18: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik ?? { baslik: "", alt: "", cubuklar: [], kaynak: "" };
  const tKilo = K(0, "nearly ten"), tYagsiz = K(0, "close to four");
  const baslar = [0.3, 0.6, tKilo, tYagsiz];
  const renkler = [RENK.yesil, RENK.koyuYesil, RENK.altin, RENK.mercan];
  const cubuklar = g.cubuklar.map((c, i) => ({ ...c, bas: baslar[i], renk: renkler[i] }));
  const a = eout(ilerle(t, 0.2, 0.6));
  const gruplar = [
    { metin: "EATING WINDOW", x: GX + GW * 0.25, bas: 0.3, renk: RENK.yesil },
    { metin: "IN-PERSON CALORIE CUTTING", x: GX + GW * 0.75, bas: K(0, "in person"), renk: RENK.altin },
  ];
  // 2. cümle: kalori grubunun çevresine çerçeve
  const aCer = eout(ilerle(t, K(1, "more weight"), 0.6));
  const aCer2 = eout(ilerle(t, K(1, "more lean"), 0.5));
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ position: "absolute", left: 160, top: 130, height: 6, width: 200 * a, background: RENK.altin }} />
      <Baslik t={t} bas={0.2} metin={g.baslik.toUpperCase()} x={156} y={200} boyut={80} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 262, opacity: a, fontFamily: INTER, fontWeight: 500, fontSize: 34, color: RENK.lacivert }}>{g.alt}</div>
      <div style={{ position: "absolute", left: GX + GW / 2 + 16, top: 412, width: GW / 2 - 32, height: 484, borderRadius: 26,
        border: `4px dashed ${RENK.altin}`, background: `rgba(184,134,43,${0.05 + 0.07 * aCer2})`, opacity: aCer }} />
      <CubukGrafik t={t} bas={0.3} cubuklar={cubuklar} x={GX} y={GY} w={GW} h={GH} maks={11.5} />
      {gruplar.map((gr) => {
        const [sc, al] = pop(t, gr.bas, 0.5);
        return (
          <div key={gr.metin} style={{ position: "absolute", left: gr.x, top: 350, transform: `translate(-50%, 0) scale(${sc})`, opacity: al,
            background: gr.renk, color: "#fff", borderRadius: 999, padding: "8px 26px", fontFamily: INTER, fontWeight: 800, fontSize: 28,
            letterSpacing: 2, whiteSpace: "nowrap" }}>{gr.metin}</div>
        );
      })}
      <div style={{ position: "absolute", left: 0, right: 0, top: 910, textAlign: "center", opacity: a, fontFamily: INTER, fontWeight: 500,
        fontSize: 24, color: "#585862" }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S18;
