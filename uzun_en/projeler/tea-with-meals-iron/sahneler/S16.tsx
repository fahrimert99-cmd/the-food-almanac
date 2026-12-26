// Sahne 16 — bitki çayı ve kakao: görselsiz çubuk grafik (meta.grafik).
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, INTER, RENK, SP, eout, ilerle, kelimeZamani, pop } from "../kutuphane";

const S16: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik!;
  const baslar = [K(1, "84"), K(1, "71"), K(1, "47")];
  const adlar = [K(1, "Peppermint"), K(1, "cocoa"), K(1, "chamomile")];
  const renkler = [RENK.koyuYesil, "#8A5A32", RENK.altin];
  const cubuklar = g.cubuklar.map((c, i) => ({ ...c, renk: renkler[i], bas: baslar[i] - 0.1 }));
  const a = eout(ilerle(t, 0.3, 0.6));
  const [sc, al] = pop(t, K(0, "off the hook"), 0.5);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ position: "absolute", left: 160, top: 130, height: 6, width: 200 * a, background: RENK.altin }} />
      <Baslik t={t} bas={0.25} metin={g.baslik.toUpperCase()} x={156} y={205} boyut={84} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 270, opacity: a, fontFamily: INTER, fontWeight: 500, fontSize: 34, color: RENK.lacivert }}>{g.alt}</div>
      <div style={{ position: "absolute", left: 1500, top: 310, opacity: al, transform: `translateX(-50%) scale(${sc})`, whiteSpace: "nowrap",
        background: RENK.kagitAcik, border: `3px solid ${RENK.mercan}`, borderRadius: 999, padding: "9px 26px", fontFamily: INTER,
        fontWeight: 800, fontSize: 28, letterSpacing: 1.5, color: RENK.mercan }}>NOT OFF THE HOOK</div>
      <CubukGrafik t={t} bas={adlar[0]} cubuklar={cubuklar} x={300} y={470} w={1320} h={350} maks={92} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 910, textAlign: "center", opacity: a, fontFamily: INTER, fontWeight: 500,
        fontSize: 24, color: "#585862" }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S16;
