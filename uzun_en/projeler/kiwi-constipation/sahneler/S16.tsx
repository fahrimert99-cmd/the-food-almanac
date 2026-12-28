// Sahne 16 — memnun olmayanların oranı: solda tepsi, sağda üç yatay çubuk (söylendikçe dolar).
import React from "react";
import { ANTON, Baslik, INTER, Kamera, KaynakEtiketi, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S16: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const satirlar = [
    { ad: "KIWI", v: 7, bas: K(0, "7 percent"), renk: RENK.koyuYesil },
    { ad: "PRUNES", v: 17, bas: K(0, "17 percent"), renk: RENK.altin },
    { ad: "PSYLLIUM", v: 38, bas: K(0, "38 percent"), renk: RENK.mercan },
  ];
  return (
    <>
      <Kamera gorsel="tam/16" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1800])} />
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} />}
      <Baslik t={t} bas={K(0, "dissatisfied") - 0.3} metin="DISSATISFIED" x={1250} y={230} boyut={104} renk={RENK.lacivert} />
      {satirlar.map((o, i) => {
        const a = eout(ilerle(t, o.bas, 0.4)), p = eout(ilerle(t, o.bas, 0.9));
        const y = 350 + i * 180;
        return (
          <div key={o.ad} style={{ position: "absolute", left: 1250, top: y, width: 620, opacity: a }}>
            <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 3, color: RENK.lacivert }}>{o.ad}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <div style={{ width: (o.v / 38) * 440 * p, height: 58, borderRadius: 10, background: o.renk }} />
              <div style={{ fontFamily: ANTON, fontSize: 80, color: o.renk }}>{o.v}%</div>
            </div>
          </div>
        );
      })}
    </>
  );
};

export default S16;
