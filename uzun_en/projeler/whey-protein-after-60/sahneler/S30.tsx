// Sahne 30 — günlük besinlerde protein (porsiyon başına).
import React from "react";
import { AbsoluteFill, ANTON, Baslik, CubukGrafik, INTER, RENK, SP, eout, ilerle, kelimeZamani } from "../kutuphane";

const ADLAR = [["FISH", "3 oz"], ["CHICKEN", "3 oz"], ["GREEK YOGURT", "6 oz"], ["COTTAGE CHEESE", "½ cup"], ["MILK", "1 cup"], ["EGG", "1"]];
const X0 = 220, W = 1480;

const S30: React.FC<SP> = ({ t, s }) => {
  const g = s.meta.grafik!;
  const K = kelimeZamani(s);
  const anlar = [K(1, "21"), K(1, "chicken"), K(1, "plain Greek"), K(2, "cottage"), K(2, "milk"), K(2, "egg")];
  const vurgulu = anlar.map((a, i) => t >= a && (i === anlar.length - 1 || t < anlar[i + 1]));
  const cubuklar = g.cubuklar.map((c, i) => ({ ...c, etiket: "", bas: anlar[i] - 0.05, renk: vurgulu[i] ? RENK.altin : RENK.yesil }));
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <Baslik t={t} bas={K(0, "everyday foods")} metin={g.baslik.toUpperCase()} x={960} y={190} boyut={80} renk={RENK.koyuYesil} hiza="orta" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 260, textAlign: "center", opacity: eout(ilerle(t, 0.8, 0.5)),
        fontFamily: INTER, fontWeight: 600, fontSize: 34, color: RENK.lacivert }}>{g.alt}</div>
      <CubukGrafik t={t} bas={anlar[0]} cubuklar={cubuklar} x={X0} y={420} w={W} h={340} maks={22} />
      {ADLAR.map(([ad, porsiyon], i) => (
        <div key={ad} style={{ position: "absolute", left: X0 + (W / 6) * (i + 0.5), top: 778, transform: "translateX(-50%)",
          width: 240, textAlign: "center", opacity: eout(ilerle(t, anlar[i] - 0.2, 0.4)), fontFamily: INTER, color: RENK.lacivert }}>
          <div style={{ fontWeight: 800, fontSize: 24, whiteSpace: "nowrap" }}>{ad}</div>
          <div style={{ fontFamily: ANTON, fontSize: 30, color: RENK.altin }}>{porsiyon}</div>
        </div>
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 890, textAlign: "center", opacity: eout(ilerle(t, 1.2, 0.5)),
        fontFamily: INTER, fontWeight: 500, fontSize: 24, color: RENK.gri }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S30;
