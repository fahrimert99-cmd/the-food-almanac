// Sahne 28 — grafik: plakta plastik olan / olmayan hastalarda kalp krizi, inme ya da ölüm.
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, INTER, RENK, SP, eout, ilerle, kelimeZamani, pop } from "../kutuphane";

const S28: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik!;
  const bas = [K(0, "20 percent"), K(1, "7.5 percent") - 0.05];
  const cubuklar = g.cubuklar.map((c, i) => ({ ...c, renk: i ? RENK.yesil : RENK.mercan, bas: bas[i] }));
  const a = eout(ilerle(t, 0.2, 0.6));
  const olaylar = [{ ifade: "heart attack", ad: "HEART ATTACK" }, { ifade: "stroke", ad: "STROKE" }, { ifade: "died", ad: "DEATH" }];
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ position: "absolute", left: 160, top: 130, height: 6, width: 200 * a, background: RENK.altin }} />
      <Baslik t={t} bas={0.3} metin={g.baslik.toUpperCase()} x={156} y={200} boyut={80} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 262, opacity: a, fontFamily: INTER, fontWeight: 500, fontSize: 34,
        color: RENK.lacivert }}>{g.alt}</div>
      <div style={{ position: "absolute", left: 160, top: 326, display: "flex", gap: 16 }}>
        {olaylar.map((o) => {
          const [sc, al] = pop(t, K(0, o.ifade), 0.45);
          return (
            <div key={o.ad} style={{ transform: `scale(${sc})`, opacity: al, background: RENK.kagitAcik, border: `3px solid ${RENK.mercan}`,
              borderRadius: 999, padding: "7px 24px", fontFamily: INTER, fontWeight: 800, fontSize: 24, letterSpacing: 2,
              color: RENK.murekkep }}>{o.ad}</div>
          );
        })}
      </div>
      <CubukGrafik t={t} bas={bas[0]} cubuklar={cubuklar} x={360} y={500} w={1200} h={320} maks={22} />
      <div style={{ position: "absolute", left: 160, right: 160, top: 906, opacity: eout(ilerle(t, 1.2, 0.6)), textAlign: "center",
        fontFamily: INTER, fontWeight: 500, fontSize: 24, color: "#585862" }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S28;
