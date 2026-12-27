// Sahne 52 — antosiyanin grafiği. Kurutulmuş (4.3) burada söylenmediği için sonraki sahnede.
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, INTER, RENK, SP, eout, ilerle, kelimeZamani } from "../kutuphane";

const S52: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik!;
  const baslar = [K(1, "fresh ones 7.2"), K(1, "Frozen berries"), K(1, "fresh ones left")];
  const sayilar = [K(1, "7.2"), K(1, "7.9"), K(1, "5.7")];
  const renkler = [RENK.yesil, RENK.koyuYesil, RENK.altin];
  // çubuk, sayısı söylenirken tamamlanır (etiketi adı söylenince gelir)
  const cubuklar = g.cubuklar.slice(0, 3).map((c, i) => ({ ...c, renk: renkler[i], bas: Math.max(baslar[i] + 0.2, sayilar[i] - 0.6) }));
  const aS = eout(ilerle(t, K(0, "surprise"), 0.6));
  const aK = eout(ilerle(t, 1.6, 0.6));
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <div style={{ position: "absolute", left: 160, top: 150, height: 6, width: 200 * aS, background: RENK.altin }} />
      <Baslik t={t} bas={0.3} metin={g.baslik.toUpperCase()} x={156} y={222} boyut={80} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 284, opacity: aS, fontFamily: INTER, fontWeight: 500, fontSize: 34,
        color: RENK.lacivert }}>{g.alt}</div>
      <CubukGrafik t={t} bas={1.0} cubuklar={cubuklar} x={300} y={450} w={1320} h={360} maks={9} />
      <div style={{ position: "absolute", left: 160, right: 160, top: 900, textAlign: "center", opacity: aK, fontFamily: INTER,
        fontWeight: 500, fontSize: 24, color: RENK.gri }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S52;
