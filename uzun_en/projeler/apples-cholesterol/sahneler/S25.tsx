// Sahne 25 — lif nereye gidiyor: pres ve posa, sağda üç basamak.
import React from "react";
import { BaslikBlok, Etiket, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S25: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const basamak = [
    { y: 440, ad: "WHOLE APPLE + PULP", not: "cell walls kept", renk: RENK.yesil, bas: K(1, "cell walls") },
    { y: 750, ad: "CLEAR JUICE", not: "filtered out", renk: RENK.mercan, bas: K(1, "filtered") },
    { y: 595, ad: "CLOUDY JUICE", not: "landed in between", renk: RENK.altin, bas: K(2, "Cloudy") },
  ];
  return (
    <>
      <Kamera gorsel="tam/25" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 50, 1830])}>
        <Etiket t={t} bas={K(1, "Pectin")} capa={[810, 830]} konum={[900, 640]} metin="PECTIN" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "fiber") - 0.6} satirlar={s.meta.baslik!.satirlar} x={1450} y={175} boyut={96} hiza="orta" />
      {basamak.map((b) => {
        const p = eout(ilerle(t, b.bas, 0.5));
        return p <= 0 ? null : (
          <div key={b.ad} style={{ position: "absolute", left: 1180, top: b.y, width: 560, opacity: p, transform: `translateX(${(1 - p) * 40}px)`,
            background: RENK.kagitAcik, border: `4px solid ${b.renk}`, borderRadius: 24, padding: "14px 30px", fontFamily: INTER,
            boxShadow: "0 8px 22px rgba(48,40,34,0.16)" }}>
            <div style={{ fontWeight: 800, fontSize: 34, color: RENK.murekkep, letterSpacing: 1 }}>{b.ad}</div>
            <div style={{ fontWeight: 500, fontSize: 28, color: RENK.lacivert }}>{b.not}</div>
          </div>
        );
      })}
    </>
  );
};

export default S25;
