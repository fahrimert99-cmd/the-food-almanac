// Sahne 38 — porsiyon başına kalsiyum grafiği; çubuklar anıldıkça yükselir.
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, Hap, INTER, RENK, SP, eout, ilerle, kelimeZamani } from "../kutuphane";

const S38: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik!;
  const balik = K(2, "Canned fish");
  const son = K(2, "too");
  // sıra: yoğurt, sardalya, süt, soya, tofu, somon
  const bas = [K(1, "415"), balik, K(1, "300"), son + 0.2, son + 0.35, balik + 0.2];
  const renk = [RENK.koyuYesil, RENK.altin, RENK.koyuYesil, RENK.yesil, RENK.yesil, RENK.altin];
  const cubuklar = g.cubuklar.map((c, i) => ({ ...c, bas: bas[i] - 0.05, renk: renk[i] }));
  const a = eout(ilerle(t, 0.2, 0.6));
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ position: "absolute", left: 160, top: 150, height: 6, width: 200 * a, background: RENK.altin }} />
      <Baslik t={t} bas={0.3} metin={g.baslik.toUpperCase()} x={156} y={222} boyut={80} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 284, opacity: a, fontFamily: INTER, fontWeight: 500, fontSize: 34, color: RENK.lacivert }}>{g.alt}</div>
      <CubukGrafik t={t} bas={0.8} cubuklar={cubuklar} x={240} y={480} w={1440} h={330} />
      <div style={{ position: "absolute", left: 1500, top: 210, transform: "translateX(-50%)", opacity: eout(ilerle(t, K(2, "soft bones"), 0.4)) }}>
        <Hap metin="FISH WITH SOFT BONES" renk={RENK.altin} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 908, textAlign: "center", opacity: a, fontFamily: INTER,
        fontWeight: 500, fontSize: 24, color: RENK.gri }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S38;
