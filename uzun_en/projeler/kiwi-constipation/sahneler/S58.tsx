// Sahne 58 — özet 2: karşılaştırmalar ve kanıtın sınırları.
import React from "react";
import { Etiket, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S58: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const kart = (bas: number, x: number, renk: string, metin: string) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: x, top: 105, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al,
        whiteSpace: "nowrap", background: RENK.lacivert, border: `4px solid ${renk}`, borderRadius: 18, padding: "12px 30px",
        fontFamily: INTER, fontWeight: 800, fontSize: 34, letterSpacing: 2, color: "#fff",
        boxShadow: "0 8px 22px rgba(48,40,34,0.2)" }}>{metin}</div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/58" pencere={kameraYolu(t, s.sure, [20, 10, 1880], [60, 30, 1800])}>
        <Etiket t={t} bas={K(0, "Any edge")} capa={[610, 390]} konum={[200, 260]} metin="KIWI" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "psyllium")} capa={[1290, 580]} konum={[1590, 880]} metin="PSYLLIUM: SMALL EDGE" renk={RENK.altin} />
        <Etiket t={t} bas={K(0, "clearly beaten")} capa={[1070, 500]} konum={[1090, 250]} metin="PRUNES: NO CLEAR WIN" renk={RENK.mercan} />
      </Kamera>
      {kart(K(0, "low certainty"), 600, RENK.altin, "LOW CERTAINTY EVIDENCE")}
      {kart(K(0, "data in people"), 1240, RENK.mercan, "OVER 60: THIN DATA")}
    </>
  );
};

export default S58;
