// Sahne 22 — kafeinsiz kolada bağlantı daha zayıf.
import React from "react";
import { Etiket, Kamera, BaslikBlok, RENK, INTER, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

// Şematik çubuklar: sayı yok, yalnızca "daha zayıf" ilişkisi
const S22: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), b = s.meta.baslik!;
  const a = eout(ilerle(t, K(0, "similar pattern"), 0.5));
  const cubuk = [
    { ad: "COLA", w: 560, renk: RENK.mercan, bas: K(0, "similar pattern"), y: 510 },
    { ad: "DECAF COLA", w: 320, renk: RENK.altin, bas: K(0, "weaker"), y: 640 },
  ];
  return (
    <>
      <Kamera gorsel="tam/22" pencere={kameraYolu(t, s.sure, [0, 30, 1860], [0, 55, 1780])}>
        <Etiket t={t} bas={K(0, "Decaffeinated")} capa={[340, 330]} konum={[730, 240]} metin="DECAF COLA" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "caffeine")} capa={[720, 780]} konum={[940, 660]} metin="CAFFEINE" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "weaker")} satirlar={b.satirlar} x={1200} y={200} boyut={100} />
      <div style={{ position: "absolute", left: 1200, top: 420, opacity: a, fontFamily: INTER, fontWeight: 800, fontSize: 26, color: RENK.lacivert }}>
        STRENGTH OF LINK <span style={{ marginLeft: 14, color: RENK.altin, border: `3px solid ${RENK.altin}`, borderRadius: 999, padding: "2px 14px", fontSize: 20 }}>ILLUSTRATIVE</span>
      </div>
      {cubuk.map((c) => {
        const p = eout(ilerle(t, c.bas, 0.9));
        return (
          <div key={c.ad} style={{ position: "absolute", left: 1200, top: c.y, opacity: Math.min(1, p * 2), fontFamily: INTER, fontWeight: 800, fontSize: 28, color: RENK.lacivert }}>
            {c.ad}
            <div style={{ marginTop: 8, height: 44, width: c.w * p, background: c.renk, borderRadius: 10 }} />
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 1200, top: 790, width: 640, opacity: eout(ilerle(t, K(1, "probably not"), 0.5)),
        fontFamily: INTER, fontWeight: 800, fontSize: 36, color: RENK.koyuYesil }}>Caffeine: maybe part, not all</div>
    </>
  );
};

export default S22;
