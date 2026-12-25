// Sahne 29 — uykusuzluk ölçeği (28 puan): 3,9'a karşı 2,3; gerçek ek fayda yaklaşık 1,6 puan.
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, INTER, RENK, SP, VurguRozet, eout, ilerle, kelimeZamani } from "../kutuphane";

const X = 200, Y = 440, W = 1000, H = 390, M = 4.6;
const yy = (v: number) => Y + H - (v / M) * H;

const S29: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik!;
  const tFark = K(1, "real extra");
  const pF = eout(ilerle(t, tFark, 0.8));
  const pA = eout(ilerle(t, K(0, "28"), 0.6));
  const cubuklar = [
    { ...g.cubuklar[0], renk: RENK.koyuYesil, bas: K(0, "3.9") },
    { ...g.cubuklar[1], renk: RENK.gri, bas: K(0, "2.3") },
  ];
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ position: "absolute", left: 160, top: 140, height: 6, width: 200 * eout(ilerle(t, 0.2, 0.6)), background: RENK.altin }} />
      <Baslik t={t} bas={K(0, "insomnia")} metin={g.baslik.toUpperCase()} x={156} y={214} boyut={80} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 280, opacity: pA, fontFamily: INTER, fontWeight: 500, fontSize: 34, color: RENK.lacivert }}>{g.alt}</div>
      <VurguRozet t={t} bas={K(0, "28")} bitis={tFark} vurgu="0–28" not="insomnia scale, points" x={1540} y={470} genislik={500} boyut={130} renk={RENK.lacivert} />
      <CubukGrafik t={t} bas={K(0, "insomnia") + 0.4} cubuklar={cubuklar} x={X} y={Y} w={W} h={H} maks={M} />
      {/* farkın vurgusu: plasebo düzeyinden magnezyum çubuğunun tepesine */}
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }} opacity={pF}>
        <rect x={X + W / 4 - 110} y={yy(3.9)} width={220} height={yy(2.3) - yy(3.9)} fill={RENK.altin} opacity={0.9} rx={8} />
        <line x1={X + W / 4 - 140} y1={yy(2.3)} x2={X + W / 4 - 140 + (W / 2 + 280) * pF} y2={yy(2.3)} stroke={RENK.altin} strokeWidth={5} strokeDasharray="16 10" />
      </svg>
      <VurguRozet t={t} bas={K(1, "1.6")} vurgu="≈1.6" not="points of real extra benefit" x={1540} y={450} genislik={500} boyut={180} />
      <div style={{ position: "absolute", left: 160, right: 160, top: 912, opacity: pA, textAlign: "center", fontFamily: INTER,
        fontWeight: 500, fontSize: 24, color: RENK.gri }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S29;
