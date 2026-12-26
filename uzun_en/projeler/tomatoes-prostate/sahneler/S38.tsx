// Sahne 38 — likopen yükseldi ama PSA ve kanser sıklığında anlamlı fark yok.
import React from "react";
import { ANTON, BaslikBlok, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S38: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const satirlar = [
    { bas: K(0, "Lycopene levels"), ad: "LYCOPENE LEVELS", sonuc: "ROSE", renk: RENK.yesil, sBas: K(0, "rose") },
    { bas: K(0, "PSA"), ad: "PSA BLOOD TEST", sonuc: "NO CLEAR GAP", renk: RENK.mercan, sBas: K(0, "PSA") + 0.3 },
    { bas: K(0, "how often"), ad: "CANCER FOUND", sonuc: "NO CLEAR GAP", renk: RENK.mercan, sBas: K(0, "cancer turned") },
    { bas: K(1, "tissue"), ad: "SOME TISSUE CHANGES", sonuc: "MORE STUDY", renk: RENK.altin, sBas: K(1, "need more") },
  ];
  return (
    <>
      <Kamera gorsel="tam/38" pencere={kameraYolu(t, s.sure, [10, 20, 1880], [30, 45, 1820])} />
      <BaslikBlok t={t} bas={K(0, "no meaningful")} satirlar={s.meta.baslik!.satirlar} x={1360} y={150} boyut={96} hiza="orta" />
      {satirlar.map((r, i) => {
        const a = eout(ilerle(t, r.bas, 0.5)) * sol(t, 1e9);
        const b = eout(ilerle(t, r.sBas, 0.4));
        return (
          <div key={i} style={{ position: "absolute", left: 930, top: 380 + i * 108, width: 900, height: 86, opacity: a,
            transform: `translateX(${(1 - a) * 30}px)`, background: "#FCF8EC", border: `3px solid ${RENK.lacivert}`, borderRadius: 22,
            display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 30px", boxSizing: "border-box",
            fontFamily: INTER, fontWeight: 800, fontSize: 34, color: RENK.lacivert }}>
            <span>{r.ad}</span>
            <span style={{ opacity: b, color: r.renk, fontFamily: ANTON, fontSize: 44 }}>{r.sonuc}</span>
          </div>
        );
      })}
    </>
  );
};

export default S38;
