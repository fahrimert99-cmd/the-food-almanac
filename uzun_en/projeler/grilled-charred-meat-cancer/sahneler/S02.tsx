// Sahne 2 — soru: kömürleşme insanda kanser yapar mı?
import React from "react";
import { ANTON, Etiket, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S02: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "cause cancer"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/02" pencere={kameraYolu(t, s.sure, [60, 52, 1730], [100, 65, 1660])}>
        <Etiket t={t} bas={K(0, "char")} capa={[520, 520]} konum={[300, 330]} metin="CHAR" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "large studies")} capa={[1290, 420]} konum={[1500, 700]} metin="LARGE STUDIES" renk={RENK.altin} />
      </Kamera>
      <div style={{ position: "absolute", left: 760, top: 130, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al,
        background: "#FCF8EC", border: `4px solid ${RENK.lacivert}`, borderRadius: 26, padding: "6px 40px 10px", whiteSpace: "nowrap",
        fontFamily: ANTON, fontSize: 82, lineHeight: 1.15, color: RENK.lacivert, boxShadow: "0 10px 26px rgba(48,40,34,0.25)" }}>
        CANCER IN PEOPLE?
      </div>
      <div style={{ position: "absolute", left: 760, top: 225, transform: "translate(-50%, 0)", opacity: pop(t, K(1, "may not say"), 0.5)[1],
        background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "8px 26px", whiteSpace: "nowrap",
        fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 2 }}>
        NOT WHAT YOU EXPECT?
      </div>
    </>
  );
};

export default S02;
