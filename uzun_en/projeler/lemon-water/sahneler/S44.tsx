// Sahne 44 — 1. ipucu: az limon; dilim, dolu bardak, temsili asit karşılaştırması.
import React from "react";
import { Baslik, Etiket, INTER, Kamera, RENK, SP, eout, ilerle, kagit, kameraYolu, kelimeZamani } from "../kutuphane";

const S44: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAz = K(2, "less acid");
  const p = eout(ilerle(t, tAz - 0.05, 0.5));
  const CUBUK = [
    { ad: "A SLICE", w: 170, renk: RENK.yesil, bas: tAz },
    { ad: "STRONG MIX", w: 420, renk: RENK.mercan, bas: K(2, "strong mix") },
  ];
  return (
    <>
      <Kamera gorsel="tam/44" pencere={kameraYolu(t, s.sure, [20, 15, 1880], [60, 40, 1780])}>
        <Etiket t={t} bas={K(2, "A slice")} capa={[640, 330]} konum={[1150, 420]} metin="ONE SLICE" renk={RENK.altin} boyut={32} />
        <Etiket t={t} bas={K(2, "full glass")} capa={[800, 610]} konum={[1180, 580]} metin="FULL GLASS" renk={RENK.lacivert} boyut={32} />
      </Kamera>
      <Baslik t={t} bas={K(1, "light")} metin={s.meta.baslik!.satirlar[0]} x={1060} y={230} boyut={124} renk={RENK.koyuYesil} />
      {p > 0 && (
        <div style={{ position: "absolute", left: 1060, top: 680, width: 700, padding: "22px 30px 26px", opacity: p,
          background: kagit(0.96), border: `3px solid ${RENK.lacivert}`, borderRadius: 24, fontFamily: INTER, fontWeight: 800 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 30, color: RENK.lacivert, marginBottom: 14 }}>
            <span>ACID</span><span style={{ fontSize: 20, color: RENK.gri, letterSpacing: 3 }}>ILLUSTRATIVE</span>
          </div>
          {CUBUK.map((c) => (
            <div key={c.ad} style={{ display: "flex", alignItems: "center", marginTop: 12 }}>
              <span style={{ width: 220, fontSize: 26, color: RENK.murekkep }}>{c.ad}</span>
              <span style={{ height: 34, width: c.w * eout(ilerle(t, c.bas, 0.6)), background: c.renk, borderRadius: 8 }} />
            </div>
          ))}
        </div>
      )}
    </>
  );
};

export default S44;
