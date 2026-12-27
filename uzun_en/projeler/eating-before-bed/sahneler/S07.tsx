// Sahne 7 — iki ziyaret: 18.00 ve 22.00 akşam yemeği, ışıklar 23.00'te.
import React from "react";
import { ANTON, Baslik, Kamera, RENK, SP, einout, ilerle, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const Saat: React.FC<{ t: number; bas: number; x: number; y: number; metin: string; renk: string }> = ({ t, bas, x, y, metin, renk }) => {
  const [sc, al] = pop(t, bas, 0.55);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, 0) scale(${sc})`, opacity: al, background: renk,
      color: "#fff", borderRadius: 24, padding: "4px 38px 10px", fontFamily: ANTON, fontSize: 92, whiteSpace: "nowrap",
      boxShadow: "0 10px 26px rgba(48,40,34,0.22)" }}>{metin}</div>
  );
};

const S07: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tIsik = K(2, "lights went out");
  const karar = einout(ilerle(t, tIsik + 0.2, 0.9));
  return (
    <>
      <Kamera gorsel="tam/07" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 22, 1840])} />
      {/* ışıklar söndü: hafif gece tonu */}
      <div style={{ position: "absolute", inset: 0, background: RENK.lacivert, opacity: 0.16 * karar }} />
      <Baslik t={t} bas={K(0, "one visit")} metin="VISIT ONE" x={450} y={112} boyut={34} renk={RENK.altin} hiza="orta" font="inter" aralik={6} />
      <Saat t={t} bas={K(0, "six")} x={450} y={146} metin="6 PM" renk={RENK.altin} />
      <Baslik t={t} bas={K(1, "On another")} metin="VISIT TWO" x={1470} y={112} boyut={34} renk={RENK.lacivert} hiza="orta" font="inter" aralik={6} />
      <Saat t={t} bas={K(1, "ten")} x={1470} y={146} metin="10 PM" renk={RENK.lacivert} />
      <Saat t={t} bas={tIsik} x={960} y={820} metin="LIGHTS OUT 11 PM" renk={RENK.koyuYesil} />
    </>
  );
};

export default S07;
