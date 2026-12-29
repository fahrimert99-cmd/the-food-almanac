// Sahne 14 — etkiler hangi dozda görüldü (standart içki, yaklaşık). Çubuklar anlatım sırasıyla yükselir.
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, Hap, INTER, RENK, SP, eout, ilerle, kelimeZamani } from "../kutuphane";

const S14: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik!;
  const rem = g.cubuklar[0], hizli = g.cubuklar[1];
  const a = eout(ilerle(t, 0.2, 0.6));
  const tKotu = K(1, "grew worse");
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ position: "absolute", left: 160, top: 150, height: 6, width: 200 * a, background: RENK.altin }} />
      <Baslik t={t} bas={0.2} metin={g.baslik.toUpperCase()} x={156} y={222} boyut={80} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 284, opacity: a, fontFamily: INTER, fontWeight: 500, fontSize: 34,
        color: RENK.lacivert }}>{g.alt}</div>
      <CubukGrafik t={t} bas={0.8} x={300} y={460} w={1320} h={340} maks={5.4} cubuklar={[
        { ...hizli, renk: RENK.yesil, bas: K(0, "five") - 0.2 },
        { ...rem, renk: RENK.mercan, bas: K(1, "about two") - 0.1 },
      ]} />
      <div style={{ position: "absolute", left: 1290, top: 440, transform: "translate(-50%, -50%)", opacity: eout(ilerle(t, tKotu - 0.1, 0.4)) }}>
        <Hap metin="WORSE AS DOSE WENT UP" renk={RENK.mercan} boyut={30} />
      </div>
      <div style={{ position: "absolute", left: 160, right: 160, top: 900, opacity: eout(ilerle(t, 1.0, 0.6)), textAlign: "center",
        fontFamily: INTER, fontWeight: 500, fontSize: 24, color: RENK.gri }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S14;
