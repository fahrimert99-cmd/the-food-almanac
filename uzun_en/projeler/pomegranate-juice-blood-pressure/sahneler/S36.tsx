// Sahne 36 — porsiyon başına şeker: 31 g ve 12 g (meta.grafik).
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, INTER, Not, RENK, SP, VurguRozet, kelimeZamani } from "../kutuphane";

const S36: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik!;
  const b1 = K(1, "full cup"), b2 = K(1, "twice");
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <Baslik t={t} bas={K(0, "Side by side")} metin={g.baslik.toUpperCase()} x={156} y={180} boyut={92} renk={RENK.koyuYesil} />
      <Not t={t} bas={K(0, "difference")} metin={g.alt} x={160} y={250} />
      <CubukGrafik t={t} bas={b1} x={240} y={440} w={1100} h={360}
        cubuklar={[{ ...g.cubuklar[0], renk: RENK.mercan, bas: b1 }, { ...g.cubuklar[1], renk: RENK.yesil, bas: b2 }]} />
      <VurguRozet t={t} bas={b2 + 0.2} vurgu="OVER 2×" not="the sugar" x={1620} y={500} genislik={420} boyut={120} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 900, textAlign: "center", fontFamily: INTER, fontWeight: 500,
        fontSize: 24, color: RENK.gri }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S36;
