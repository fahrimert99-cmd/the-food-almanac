// Sahne 39 — 170 g sade yoğurtta protein: Yunan 17 g, normal 10 g.
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, GorselKart, INTER, RENK, SP, VurguRozet, eout, ilerle, kelimeZamani } from "../kutuphane";

const S39: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik!;
  const t17 = K(0, "17"), t10 = K(1, "10");
  const a = eout(ilerle(t, 0.3, 0.6));
  const aK = eout(ilerle(t, 1.0, 0.6));
  const cubuklar = [
    { ...g.cubuklar[0], renk: RENK.koyuYesil, bas: t17 - 0.05 },
    { ...g.cubuklar[1], renk: RENK.yesil, bas: t10 - 0.05 },
  ];
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ position: "absolute", left: 160, top: 130, height: 6, width: 200 * a, background: RENK.altin }} />
      <Baslik t={t} bas={0.3} metin={g.baslik.toUpperCase()} x={156} y={205} boyut={72} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 268, opacity: a, fontFamily: INTER, fontWeight: 500, fontSize: 34, color: RENK.lacivert }}>{g.alt}</div>
      <VurguRozet t={t} bas={K(0, "6 ounces")} bitis={t17 - 0.3} vurgu="6 OZ" not="one serving, about 170 g" x={960} y={480} />
      <CubukGrafik t={t} bas={t17} cubuklar={cubuklar} x={560} y={460} w={800} h={340} maks={19} />
      <GorselKart t={t} bas={K(0, "Greek yogurt")} gorsel="tam/38" kirp={[130, 0, 1010, 1060]} x={300} y={600} w={300} h={260} aci={-3} etiket="GREEK" />
      <GorselKart t={t} bas={K(1, "plain skim")} gorsel="tam/35" kirp={[80, 260, 940, 885]} x={1620} y={600} w={320} h={240} aci={3} etiket="REGULAR" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 910, textAlign: "center", opacity: aK, fontFamily: INTER,
        fontWeight: 500, fontSize: 24, color: "#585862" }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S39;
