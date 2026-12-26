// Sahne 12 — suya göre emilim: çay ve kahve aşağı, portakal suyu yukarı.
import React from "react";
import { AbsoluteFill, ANTON, Baslik, INTER, RENK, SP, eout, ilerle, kagit, kelimeZamani, pop } from "../kutuphane";

const SIFIR = 540, OLCEK = 3.3;

const S12: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const g = s.meta.grafik!;
  const cubuklar = [
    { ad: "TEA", deger: -62, metin: g.cubuklar[0].metin, bas: K(0, "62"), ad_bas: K(0, "tea"), x: 560 },
    { ad: "COFFEE", deger: -35, metin: g.cubuklar[1].metin, bas: K(0, "35"), ad_bas: K(0, "coffee"), x: 960 },
    { ad: "ORANGE JUICE", deger: 85, metin: "+85%", bas: K(1, "85"), ad_bas: K(1, "Orange juice"), x: 1360 },
  ];
  const a = eout(ilerle(t, 0.2, 0.6));
  const aS = eout(ilerle(t, K(0, "water"), 0.5));
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 85% 75% at 50% 55%, #FBF8F1 0%, ${RENK.kagit} 62%, ${kagit(1)} 100%)` }}>
      <Baslik t={t} bas={0.3} metin="IRON ABSORBED" x={156} y={170} boyut={88} renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 160, top: 232, opacity: a, fontFamily: INTER, fontWeight: 500, fontSize: 34, color: RENK.lacivert }}>{g.alt}</div>
      <div style={{ position: "absolute", left: 300, top: SIFIR - 2, width: 1320 * aS, height: 5, background: RENK.lacivert }} />
      <div style={{ position: "absolute", left: 180, top: SIFIR - 20, opacity: aS, fontFamily: INTER, fontWeight: 800, fontSize: 30, color: RENK.lacivert }}>WATER</div>
      {cubuklar.map((c) => {
        const p = eout(ilerle(t, c.bas, 0.9));
        const h = Math.abs(c.deger) * OLCEK * p;
        const yukari = c.deger > 0;
        const renk = yukari ? RENK.yesil : RENK.mercan;
        const [sc, al] = pop(t, c.bas + 0.3, 0.5);
        const [sa, aa] = pop(t, c.ad_bas, 0.45);
        return (
          <React.Fragment key={c.ad}>
            <div style={{ position: "absolute", left: c.x - 100, width: 200, top: yukari ? SIFIR - h : SIFIR + 3, height: h,
              background: renk, borderRadius: yukari ? "12px 12px 0 0" : "0 0 12px 12px" }} />
            <div style={{ position: "absolute", left: c.x - 180, width: 360, textAlign: "center", fontFamily: ANTON, fontSize: 84, color: renk,
              top: yukari ? SIFIR - h - 118 : SIFIR + h + 8, opacity: al, transform: `scale(${sc})` }}>{c.metin}</div>
            <div style={{ position: "absolute", left: c.x - 180, width: 360, textAlign: "center", fontFamily: INTER, fontWeight: 800, fontSize: 32,
              color: RENK.lacivert, top: yukari ? SIFIR + 20 : SIFIR - 56, opacity: aa, transform: `scale(${sa})` }}>{c.ad}</div>
          </React.Fragment>
        );
      })}
      <div style={{ position: "absolute", left: 0, right: 0, top: 908, textAlign: "center", opacity: a, fontFamily: INTER, fontWeight: 500,
        fontSize: 24, color: RENK.gri }}>{g.kaynak}</div>
    </AbsoluteFill>
  );
};

export default S12;
