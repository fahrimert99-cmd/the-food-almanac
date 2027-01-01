// Sahne 30 — kısa testin sınırı; "asit kalsiyumu çeker" fikri zayıflıyor
import React from "react";
import { Etiket, Hap, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol, INTER, ANTON, pop } from "../kutuphane";

const Kart: React.FC<{ t: number; bas: number; bitis?: number; x: number; y: number; ust: string; alt: string; renk: string }> =
  ({ t, bas, bitis = 1e9, x, y, ust, alt, renk }) => {
    const [sc, al] = pop(t, bas, 0.55);
    const a = al * sol(t, bitis);
    if (a <= 0) return null;
    return (
      <div style={{ position: "absolute", left: x, top: y, width: 400, transform: `translate(-50%, 0) scale(${sc})`, opacity: a,
        background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 24, padding: "14px 12px 18px", textAlign: "center",
        boxShadow: "0 10px 26px rgba(48,40,34,0.2)" }}>
        <div style={{ fontFamily: ANTON, fontSize: 66, lineHeight: 1.15, color: renk }}>{ust}</div>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 27, color: RENK.lacivert }}>{alt}</div>
      </div>
    );
  };

const S30: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tAma = K(1, "But");
  const pCizgi = eout(ilerle(t, K(1, "pulls") + 0.4, 0.6));
  const [sc, al] = pop(t, K(1, "simple idea"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/30" pencere={kameraYolu(t, s.sure, [70, 40, 1780], [130, 74, 1660])}>
        <Etiket t={t} bas={K(1, "cola")} capa={[965, 545]} konum={[965, 330]} metin="COLA" renk={RENK.mercan} boyut={34} />
      </Kamera>
      <Kart t={t} bas={K(0, "short test")} bitis={tAma - 0.3} x={270} y={230} ust="SHORT TEST" alt="a few hours, not years" renk={RENK.lacivert} />
      <Kart t={t} bas={K(0, "young women")} bitis={tAma - 0.3} x={270} y={470} ust="YOUNG" alt="women were tested" renk={RENK.lacivert} />
      <Kart t={t} bas={K(0, "decades")} bitis={tAma - 0.3} x={1650} y={230} ust="DECADES" alt="not measured here" renk={RENK.mercan} />
      <Kart t={t} bas={K(0, "70")} bitis={tAma - 0.3} x={1650} y={470} ust="AGE 70?" alt="this test cannot tell" renk={RENK.mercan} />
      {al > 0 && (
        <div style={{ position: "absolute", left: 270, top: 300, width: 420, transform: `translate(-50%, 0) scale(${sc})`, opacity: al,
          background: "#FCF8EC", border: `4px solid ${RENK.lacivert}`, borderRadius: 24, padding: "18px 10px", textAlign: "center",
          fontFamily: ANTON, fontSize: 62, lineHeight: 1.2, color: RENK.lacivert }}>
          {["ACID PULLS", "CALCIUM OUT"].map((m) => (
            <div key={m} style={{ position: "relative", display: "table", margin: "0 auto" }}>
              {m}
              <div style={{ position: "absolute", left: 0, top: "52%", height: 9, width: `${pCizgi * 100}%`, background: RENK.mercan }} />
            </div>
          ))}
        </div>
      )}
      <div style={{ position: "absolute", left: 1650, top: 340, transform: "translate(-50%, 0)", opacity: eout(ilerle(t, K(1, "straight out"), 0.5)) }}>
        <Hap metin="IDEA WEAKENED" renk={RENK.yesil} boyut={32} />
      </div>
    </>
  );
};

export default S30;
