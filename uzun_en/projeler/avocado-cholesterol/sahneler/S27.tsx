// Sahne 27 — LDL düşüşü grafiği; her çubuk değeri söylenirken yükselir.
import React from "react";
import { AbsoluteFill, ANTON, Baslik, CubukGrafik, INTER, RENK, SP, eout, ilerle, kelimeZamani } from "../kutuphane";

const S27: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), g = s.meta.grafik!;
  const bas = [K(1, "about 7"), K(1, "about 8"), K(1, "about 13.5")];
  const renk = [RENK.altin, RENK.koyuYesil, RENK.yesil];
  const a = eout(ilerle(t, K(0, "all three"), 0.6));
  const pv = eout(ilerle(t, K(1, "avocado diet"), 0.6));
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <Baslik t={t} bas={0.1} metin="HOW FAR LDL FELL" x={960} y={180} boyut={96} hiza="orta" renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 260, textAlign: "center", opacity: a, fontFamily: INTER, fontWeight: 500,
        fontSize: 34, color: RENK.lacivert }}>{g.alt}</div>
      {/* avokado sütununun arkasında vurgu bandı */}
      <div style={{ position: "absolute", left: 1150, top: 330, width: 380, height: 560, borderRadius: 28, background: RENK.altin, opacity: 0.12 * pv }} />
      <CubukGrafik t={t} bas={0.6} x={360} y={450} w={1200} h={360} maks={15}
        cubuklar={g.cubuklar.map((c, i) => ({ ...c, renk: renk[i], bas: bas[i] }))} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 912, textAlign: "center", opacity: a, fontFamily: INTER, fontWeight: 500,
        fontSize: 24, color: RENK.gri }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S27;
