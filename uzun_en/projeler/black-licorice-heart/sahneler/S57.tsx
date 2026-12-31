// Sahne 57 — adım 5: doktoruna ya da eczacına söyle.
import React from "react";
import { ANTON, BaslikBlok, Etiket, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// Adım numarası rozeti
const Adim: React.FC<{ t: number; no: number; x: number; y: number }> = ({ t, no, x, y }) => {
  const [sc, al] = pop(t, 0.05, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `scale(${sc})`, opacity: al, display: "flex", alignItems: "center", gap: 14,
      background: RENK.lacivert, borderRadius: 999, padding: "8px 28px 8px 8px", fontFamily: INTER, fontWeight: 800, fontSize: 28,
      letterSpacing: 3, color: "#fff", whiteSpace: "nowrap" }}>
      <span style={{ width: 58, height: 58, borderRadius: "50%", background: RENK.altin, display: "flex", alignItems: "center",
        justifyContent: "center", fontFamily: ANTON, fontSize: 36, letterSpacing: 0 }}>{no}</span>
      STEP {no} OF 5
    </div>
  );
};

const S57: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/57" pencere={kameraYolu(t, s.sure, [10, 5, 1900], [50, 30, 1820])}>
        <Etiket t={t} bas={K(1, "licorice candy")} capa={[1400, 660]} konum={[1660, 430]} metin="LICORICE" renk={RENK.mercan} />
        <Etiket t={t} bas={K(2, "lab test")} capa={[1150, 330]} konum={[1450, 230]} metin="LAB TEST" renk={RENK.altin} />
        <Etiket t={t} bas={K(2, "potassium")} capa={[1150, 500]} konum={[870, 450]} metin="CHECKS POTASSIUM" renk={RENK.yesil} />
      </Kamera>
      <Adim t={t} no={5} x={56} y={56} />
      <BaslikBlok t={t} bas={K(1, "Tell")} satirlar={["TELL YOUR DOCTOR", "OR PHARMACIST"]} x={60} y={200} boyut={76} />
      <AdimAkisiSirasiz t={t} K={K} />
    </>
  );
};

// "about": candy · tea · supplements (oksuz, söylendikçe)
const AdimAkisiSirasiz: React.FC<{ t: number; K: (i: number, f: string) => number }> = ({ t, K }) => (
  <div style={{ position: "absolute", left: 60, top: 345, display: "flex", gap: 16 }}>
    {([["CANDY", "candy"], ["TEA", "tea"], ["SUPPLEMENTS", "supplements"]] as const).map(([m, f]) => {
      const [sc, al] = pop(t, K(1, f), 0.5);
      return (
        <div key={m} style={{ transform: `scale(${sc})`, opacity: al, background: RENK.kagitAcik, border: `3px solid ${RENK.altin}`,
          borderRadius: 999, padding: "10px 26px", fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 1.5,
          color: RENK.murekkep, boxShadow: "0 8px 22px rgba(48,40,34,0.14)" }}>{m}</div>
      );
    })}
  </div>
);

export default S57;
