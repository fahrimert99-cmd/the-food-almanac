// Sahne 43 — solda akış (kahve → bekleme → emilim), sonra doktor ve kan testi.
import React from "react";
import { ANTON, Etiket, INTER, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S43: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const kart = (bas: number, y: number, ust: string, ana: string, renk: string, bitis = 1e9) => {
    const p = eout(ilerle(t, bas, 0.5));
    return (
      <div style={{ position: "absolute", left: 80, top: y, width: 540, opacity: p * sol(t, bitis), transform: `translateX(${(1 - p) * -36}px)`,
        background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 24, padding: "14px 30px 18px",
        boxShadow: "0 10px 26px rgba(48,40,34,0.16)" }}>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 24, letterSpacing: 3, color: RENK.altin }}>{ust}</div>
        <div style={{ fontFamily: ANTON, fontSize: 56, lineHeight: 1.2, color: renk }}>{ana}</div>
      </div>
    );
  };
  const b1 = c[1].bas - 0.2;
  return (
    <>
      <Kamera gorsel="tam/43" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [90, 50, 1780])}>
        <Etiket t={t} bas={K(1, "tell your doctor")} capa={[1000, 320]} konum={[1180, 140]} metin="TELL YOUR DOCTOR" renk={RENK.altin} />
      </Kamera>
      {kart(K(0, "with coffee"), 200, "FOR YEARS", "PILL WITH COFFEE", RENK.lacivert, b1)}
      {kart(K(0, "wait an hour"), 420, "THEN, SUDDENLY", "WAIT AN HOUR", RENK.lacivert, b1)}
      {kart(K(0, "absorb more"), 640, "YOU MAY", "ABSORB MORE ↑", RENK.mercan, b1)}
      {kart(K(1, "before you change"), 420, "FIRST", "ASK, THEN CHANGE", RENK.koyuYesil, c[2].bas - 0.2)}
      {kart(K(2, "blood test"), 300, "LATER", "BLOOD TEST", RENK.lacivert)}
      {kart(K(2, "some weeks"), 520, "WHEN", "SOME WEEKS ON", RENK.lacivert)}
      {kart(K(2, "dose still fits"), 740, "IT CAN SHOW", "DOES THE DOSE FIT?", RENK.koyuYesil)}
    </>
  );
};

export default S43;
