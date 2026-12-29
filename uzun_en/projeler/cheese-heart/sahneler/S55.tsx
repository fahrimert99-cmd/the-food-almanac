import React from "react";
import { ANTON, Etiket, Hap, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// Kimler danışmalı: üstte durumlar, altta tavsiye kartı
const S55: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const degis = K(1, "Do not") - 0.2;
  const durumlar = [
    { bas: K(0, "kidney disease"), metin: "KIDNEY DISEASE" },
    { bas: K(0, "heart failure"), metin: "HEART FAILURE" },
    { bas: K(0, "high cholesterol"), metin: "TREATED HIGH CHOLESTEROL" },
  ];
  const kart = (bas: number, bitis: number, metin: string, renk: string) => {
    const [sc, al] = pop(t, bas, 0.55);
    const a = al * sol(t, bitis);
    if (a <= 0) return null;
    return (
      <div style={{ position: "absolute", left: 960, top: 800, transform: `translate(-50%, 0) scale(${sc})`, opacity: a,
        whiteSpace: "nowrap", background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 26, padding: "8px 44px 12px",
        fontFamily: ANTON, fontSize: 64, lineHeight: 1.3, color: RENK.lacivert, boxShadow: "0 10px 26px rgba(48,40,34,0.22)" }}>
        {metin}
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/55" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 20, 1830])}>
        <Etiket t={t} bas={K(0, "how cheese")} capa={[1340, 590]} konum={[1660, 440]} metin="HOW IT FITS" renk={RENK.altin} />
      </Kamera>
      <div style={{ position: "absolute", left: 80, width: 1480, top: 105, display: "flex", justifyContent: "center", gap: 24 }}>
        {durumlar.map((d) => {
          const [sc, a] = pop(t, d.bas, 0.5);
          return (
            <div key={d.metin} style={{ opacity: a, transform: `scale(${sc})` }}>
              <Hap metin={d.metin} renk={RENK.mercan} boyut={30} />
            </div>
          );
        })}
      </div>
      {kart(K(0, "ask your"), degis, "ASK YOUR DOCTOR OR DIETITIAN", RENK.yesil)}
      {kart(K(1, "Do not"), 1e9, "DON’T CHANGE MEDICINE ON YOUR OWN", RENK.mercan)}
    </>
  );
};
export default S55;
