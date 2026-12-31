// Sahne 31 — taze fasulye: yenebilir bardak başına fiyat.
import React from "react";
import { AbsoluteFill, Baslik, CubukGrafik, GorselKart, Hap, INTER, RENK, SP, eout, ilerle, kelimeZamani, pop } from "../kutuphane";

const S31: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik!;
  const baslar = [K(1, "67 cents"), K(1, "1 dollar"), K(1, "3 dollars")];
  const renkler = [RENK.yesil, RENK.lacivert, RENK.mercan];
  const a = eout(ilerle(t, 0.3, 0.6));
  const [sc, al] = pop(t, K(1, "fresh") + 0.5, 0.5);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, #EFE9DC 100%)` }}>
      <Baslik t={t} bas={K(0, "Price")} metin={g.baslik.toUpperCase()} x={160} y={190} boyut={80} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 164, top: 254, opacity: a, fontFamily: INTER, fontWeight: 500, fontSize: 34, color: RENK.lacivert }}>{g.alt}</div>
      <GorselKart t={t} bas={K(0, "cans")} bitis={baslar[0] - 0.7} gorsel="tam/29" kirp={[260, 90, 1800, 965]} x={960} y={580} w={760} h={432} />
      <CubukGrafik t={t} bas={baslar[0]} x={300} y={450} w={1320} h={360}
        cubuklar={g.cubuklar.map((c, i) => ({ ...c, renk: renkler[i], bas: baslar[i] - 0.05 }))} />
      <div style={{ position: "absolute", left: 520, top: 590, opacity: al, transform: `translate(-50%, 0) scale(${sc})` }}>
        <Hap metin="LOWEST COST" renk={RENK.yesil} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 900, textAlign: "center", opacity: a, fontFamily: INTER, fontWeight: 500,
        fontSize: 24, color: RENK.gri }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S31;
