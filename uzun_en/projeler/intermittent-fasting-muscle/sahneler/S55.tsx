// Sahne 55 — kimler oruç planından uzak durmalı.
import React from "react";
import { AltSis, Baslik, Ikon, Kamera, RENK, SP, INTER, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S55: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const kutu = (bas: number, metin: string, x: number) => {
    const [sc, a] = pop(t, bas, 0.55);
    return (
      <div style={{ position: "absolute", left: x, top: 330, width: 380, transform: `translate(-50%, 0) scale(${sc})`, opacity: a,
        background: "#FCF8EC", border: `4px solid ${RENK.mercan}`, borderRadius: 26, padding: "62px 22px 28px", textAlign: "center",
        fontFamily: INTER, fontWeight: 800, fontSize: 36, lineHeight: 1.25, color: RENK.lacivert,
        boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>{metin}</div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/55" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])} />
      <AltSis a={0.5} />
      <Baslik t={t} bas={K(0, "avoid fasting")} metin="AVOID FASTING" x={300} y={130} boyut={68} hiza="orta" renk={RENK.mercan} />
      <Baslik t={t} bas={K(0, "avoid fasting")} metin="PLANS" x={300} y={210} boyut={68} hiza="orta" renk={RENK.mercan} />
      {kutu(K(0, "history of"), "History of eating disorders", 280)}
      {kutu(K(0, "anyone"), "Anyone who is pregnant", 1640)}
      <Ikon t={t} bas={K(0, "history of") + 0.1} ad="carpi" x={280} y={335} zemin={RENK.mercan} />
      <Ikon t={t} bas={K(0, "anyone") + 0.1} ad="carpi" x={1640} y={335} zemin={RENK.mercan} />
    </>
  );
};

export default S55;
