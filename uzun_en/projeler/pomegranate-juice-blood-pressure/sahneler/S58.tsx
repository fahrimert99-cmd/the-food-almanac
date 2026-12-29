// Sahne 58 — kapanış önerisi: üç onaylı adım, sonra doktor/eczacı. Üstteki boş kâğıt kullanılır.
import React from "react";
import { Baslik, IkonYol, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S58: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tDr = K(1, "doctor");
  const adimlar = [
    { bas: K(0, "Enjoy"), metin: "ENJOY IT IF YOU LIKE" },
    { bas: K(0, "measure"), metin: "MEASURE YOUR NUMBERS" },
    { bas: K(0, "one small part"), metin: "ONE SMALL PART" },
  ];
  const aNot = eout(ilerle(t, K(1, "belongs"), 0.5));
  return (
    <>
      <Kamera gorsel="tam/58" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 10, 1860])} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 130, display: "flex", justifyContent: "center", gap: 28, opacity: sol(t, tDr - 0.45) }}>
        {adimlar.map((a) => {
          const [sc, al] = pop(t, a.bas, 0.5);
          return (
            <div key={a.metin} style={{ transform: `scale(${sc})`, opacity: al, display: "flex", alignItems: "center", gap: 14,
              background: RENK.kagitAcik, border: `3px solid ${RENK.yesil}`, borderRadius: 999, padding: "10px 30px 10px 12px",
              fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 1, color: RENK.murekkep, whiteSpace: "nowrap",
              boxShadow: "0 8px 22px rgba(48,40,34,0.16)" }}>
              <span style={{ width: 48, height: 48, borderRadius: "50%", background: RENK.yesil, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <IkonYol ad="onay" boyut={32} renk="#fff" />
              </span>
              {a.metin}
            </div>
          );
        })}
      </div>
      <Baslik t={t} bas={tDr} metin="ASK YOUR DOCTOR OR PHARMACIST" x={960} y={140} boyut={82} hiza="orta" renk={RENK.lacivert} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 205, textAlign: "center", opacity: aNot,
        fontFamily: INTER, fontWeight: 600, fontSize: 36, color: RENK.koyuYesil }}>does it belong in your day?</div>
    </>
  );
};

export default S58;
