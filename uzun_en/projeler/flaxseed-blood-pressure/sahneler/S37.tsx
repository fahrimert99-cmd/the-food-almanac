// Sahne 37 — çalışmalar neden farklı sonuç veriyor.
import React from "react";
import { Baslik, Kamera, RENK, SP, INTER, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S37: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const farklar = [
    { bas: K(0, "amounts"), metin: "AMOUNTS" },
    { bas: K(0, "products"), metin: "PRODUCTS" },
    { bas: K(0, "people"), metin: "PEOPLE" },
    { bas: K(0, "lengths of time"), metin: "LENGTH OF TIME" },
  ];
  return (
    <>
      <Kamera gorsel="tam/37" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1840])} />
      <Baslik t={t} bas={K(0, "different")} metin="DIFFERENT…" x={960} y={140} boyut={92} hiza="orta" renk={RENK.lacivert} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 230, display: "flex", justifyContent: "center", gap: 28 }}>
        {farklar.map((f) => {
          const [sc, al] = pop(t, f.bas, 0.5);
          return (
            <div key={f.metin} style={{ transform: `scale(${sc})`, opacity: al, background: RENK.kagitAcik, border: `3px solid ${RENK.altin}`,
              borderRadius: 999, padding: "12px 34px", fontFamily: INTER, fontWeight: 800, fontSize: 34, color: RENK.murekkep,
              boxShadow: "0 8px 22px rgba(48,40,34,0.16)", whiteSpace: "nowrap" }}>{f.metin}</div>
          );
        })}
      </div>
      <Baslik t={t} bas={K(1, "answers")} metin="ANSWERS FAR APART" x={960} y={900} boyut={80} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S37;
