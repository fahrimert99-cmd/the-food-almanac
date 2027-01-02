// Sahne 17 — mikro ve nano boyutları; sayılar kaba tahmin.
import React from "react";
import { BaslikBlok, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S17: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const tGor = K(0, "too small");
  const KARTLAR = [
    { bas: K(0, "Micro"), ad: "MICROPLASTICS", not: "smaller than a few millimeters", nokta: 44, y: 170 },
    { bas: K(1, "Nanoplastics"), ad: "NANOPLASTICS", not: "smaller still", nokta: 12, y: 390 },
  ];
  return (
    <>
      <Kamera gorsel="tam/17" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1810])} />
      {KARTLAR.map((k) => {
        const [sc, al] = pop(t, k.bas, 0.55);
        const [se, ae] = pop(t, tGor, 0.5);
        return (
          <div key={k.ad} style={{ position: "absolute", left: 1120, top: k.y, width: 720, height: 180, display: "flex",
            alignItems: "center", gap: 28, padding: "0 30px", boxSizing: "border-box", background: RENK.kagitAcik,
            border: `3px solid ${RENK.lacivert}`, borderRadius: 26, transform: `scale(${sc})`, opacity: al,
            boxShadow: "0 10px 26px rgba(48,40,34,0.16)" }}>
            <div style={{ width: 60, display: "flex", justifyContent: "center", flex: "none" }}>
              <div style={{ width: k.nokta, height: k.nokta, borderRadius: "40% 55% 45% 50%", background: "#6B625A" }} />
            </div>
            <div style={{ fontFamily: INTER, color: RENK.lacivert }}>
              <div style={{ fontWeight: 800, fontSize: 40, letterSpacing: 2 }}>{k.ad}</div>
              <div style={{ fontWeight: 500, fontSize: 30 }}>{k.not}</div>
              {k.nokta > 20 && (
                <div style={{ fontWeight: 800, fontSize: 26, color: RENK.mercan, transform: `scale(${se})`,
                  transformOrigin: "0 50%", opacity: ae }}>many too small to see</div>
              )}
            </div>
          </div>
        );
      })}
      <BaslikBlok t={t} bas={K(2, "rough estimates") - 0.1} satirlar={b.satirlar} x={1480} y={700} boyut={110} hiza="orta" />
    </>
  );
};

export default S17;
