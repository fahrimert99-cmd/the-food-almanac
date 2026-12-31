// Sahne 28 — grafik: üst tansiyon artışı (yüksek tansiyonlu / sağlıklı).
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, INTER, RENK, SP, VurguRozet, eout, ilerle, kelimeZamani } from "../kutuphane";

const S28: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik!;
  const baslar = [K(0, "15 points") - 0.05, K(0, "3 and a half") - 0.05];
  const cubuklar = g.cubuklar.map((c, i) => ({ ...c, renk: i ? RENK.yesil : RENK.mercan, bas: baslar[i],
    etiket: i ? "HEALTHY VOLUNTEERS" : "HIGH BLOOD PRESSURE" }));
  const a = eout(ilerle(t, 0.2, 0.6));
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ position: "absolute", left: 160, top: 150, height: 6, width: 200 * a, background: RENK.altin }} />
      <Baslik t={t} bas={0.25} metin={g.baslik.toUpperCase()} x={156} y={222} boyut={76} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 284, opacity: a, fontFamily: INTER, fontWeight: 500, fontSize: 34, color: RENK.lacivert }}>{g.alt} · points (mmHg)</div>
      <CubukGrafik t={t} bas={baslar[0]} cubuklar={cubuklar} x={160} y={460} w={1200} h={350} />
      <VurguRozet t={t} bas={K(1, "four times")} vurgu="4×+" not="more than four times as much" x={1600} y={500} genislik={440} boyut={130} renk={RENK.mercan} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 908, textAlign: "center", opacity: eout(ilerle(t, 1, 0.6)),
        fontFamily: INTER, fontWeight: 500, fontSize: 24, color: RENK.gri }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S28;
