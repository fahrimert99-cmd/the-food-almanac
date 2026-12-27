// Sahne 11 — genç yetişkinlerden 70'e yakın, tip 2 diyabetli birine geçiş.
import React from "react";
import { Etiket, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, INTER, ANTON } from "../kutuphane";

const S11: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t20 = K(0, "young people"), t70 = K(1, "closer to 70"), tSoru = K(2, "may not carry over");
  const aK = eout(ilerle(t, t20, 0.5));
  const pYol = eout(ilerle(t, t70, 0.9));
  const [s1, a1] = pop(t, t20, 0.5);
  const [s2, a2] = pop(t, t70, 0.5);
  const [sq, aq] = pop(t, tSoru, 0.5);
  const daire = (x: number, metin: string, renk: string, sc: number, a: number) => (
    <div style={{ position: "absolute", left: x - 65, top: 812, width: 130, height: 130, borderRadius: "50%", background: renk,
      color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: ANTON, fontSize: metin.length > 3 ? 36 : 52,
      transform: `scale(${sc})`, opacity: a, border: `4px solid ${RENK.kagitAcik}` }}>{metin}</div>
  );
  return (
    <>
      <Kamera gorsel="tam/11" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 20, 1810])}>
        <Etiket t={t} bas={K(1, "type 2 diabetes")} capa={[750, 560]} konum={[1030, 110]} metin="TYPE 2 DIABETES" renk={RENK.mercan} />
      </Kamera>
      {/* yaş ölçeği kartı */}
      <div style={{ position: "absolute", left: 930, top: 790, width: 930, height: 165, borderRadius: 30, opacity: aK,
        background: "rgba(252,248,236,0.96)", boxShadow: "0 10px 26px rgba(48,40,34,0.2)" }} />
      <div style={{ position: "absolute", left: 1100, top: 874, width: 590 * pYol, borderTop: `6px dashed ${RENK.altin}` }} />
      {daire(1035, t < K(2, "twenties") ? "YOUNG" : "20s", RENK.lacivert, s1, a1)}
      {daire(1755, "≈70", RENK.koyuYesil, s2, a2)}
      <div style={{ position: "absolute", left: 1395, top: 838, transform: `translateX(-50%) scale(${sq})`, opacity: aq,
        whiteSpace: "nowrap", background: RENK.kagitAcik, border: `3px solid ${RENK.mercan}`, borderRadius: 999, padding: "14px 30px",
        fontFamily: INTER, fontWeight: 800, fontSize: 30, color: RENK.lacivert }}>SAME RESULT?</div>
      <div style={{ position: "absolute", left: 60, top: 70, opacity: eout(ilerle(t, K(2, "study closer to home"), 0.5)),
        background: RENK.kagitAcik, border: `3px solid ${RENK.koyuYesil}`, borderRadius: 24, padding: "6px 30px",
        fontFamily: ANTON, fontSize: 58, color: RENK.koyuYesil }}>CLOSER TO HOME</div>
    </>
  );
};

export default S11;
