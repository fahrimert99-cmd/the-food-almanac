// Sahne 47 — USDA güvenli iç sıcaklıkları; her çubuk sayısı söylenince yükselir.
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, Hap, INTER, RENK, SP, eout, ilerle, kelimeZamani, pop } from "../kutuphane";

const S47: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik!;
  const baslar = [K(1, "145") - 0.05, K(2, "160") - 0.05, K(3, "165") - 0.05];
  const cubuklar = g.cubuklar.map((c, i) => ({ ...c, bas: baslar[i], renk: i === 2 ? RENK.koyuYesil : RENK.yesil }));
  const a = eout(ilerle(t, 0.2, 0.6));
  const hap = (bas: number, metin: string, x: number, y: number) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${sc})`, opacity: al }}>
        <Hap metin={metin} renk={RENK.altin} boyut={26} />
      </div>
    );
  };
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ position: "absolute", left: 160, top: 150, height: 6, width: 200 * a, background: RENK.altin }} />
      <Baslik t={t} bas={0.3} metin={g.baslik.toUpperCase()} x={156} y={222} boyut={80} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 284, opacity: a, fontFamily: INTER, fontWeight: 500, fontSize: 34, color: RENK.lacivert }}>{g.alt}</div>
      <CubukGrafik t={t} bas={1.2} cubuklar={cubuklar} x={300} y={440} w={1320} h={340} />
      {hap(K(1, "beef"), "BEEF · PORK · FISH", 520, 872)}
      {hap(K(1, "three minute"), "3-MIN REST FOR MEAT", 520, 390)}
      <div style={{ position: "absolute", left: 0, right: 0, top: 915, textAlign: "center", opacity: eout(ilerle(t, 1, 0.6)),
        fontFamily: INTER, fontWeight: 500, fontSize: 24, color: "#585862" }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S47;
