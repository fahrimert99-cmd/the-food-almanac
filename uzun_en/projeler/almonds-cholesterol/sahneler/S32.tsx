// Sahne 32 — fonlama açıklaması: bahçe solda, bilgi kartları sağda.
import React from "react";
import { ANTON, Baslik, INTER, Kamera, Not, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani } from "../kutuphane";

const S32: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const kart = (bas: number, y: number, ust: string, alt: string, altBas: number) => {
    const a = eout(ilerle(t, bas, 0.5)), a2 = eout(ilerle(t, altBas, 0.5));
    return (
      <div style={{ position: "absolute", left: 1150, top: y, width: 660, height: 170, boxSizing: "border-box", opacity: a,
        transform: `translateX(${(1 - a) * 40}px)`, background: RENK.kagitAcik, border: `3px solid ${RENK.lacivert}`, borderRadius: 24,
        padding: "24px 36px", boxShadow: "0 10px 26px rgba(48,40,34,0.16)" }}>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 24, letterSpacing: 4, color: RENK.altin }}>{ust}</div>
        <div style={{ opacity: a2, fontFamily: ANTON, fontSize: 46, lineHeight: 1.5, color: RENK.lacivert, whiteSpace: "nowrap" }}>{alt}</div>
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/32" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 40, 1840])} />
      <Baslik t={t} bas={K(0, "2025 review") - 0.2} metin={b.satirlar.join(" ")} x={1480} y={250} boyut={140} renk={RENK.koyuYesil} hiza="orta" />
      {b.not && <Not t={t} bas={K(0, "funded")} metin={b.not} x={1480} y={350} hiza="orta" genislik={660} boyut={30} />}
      {kart(K(0, "funded"), 440, "FUNDED BY", "ALMOND BOARD OF CALIFORNIA", K(0, "Almond Board"))}
      {kart(K(0, "its authors"), 650, "THE AUTHORS' FIRM", "PAID CONSULTING FOR THE BOARD", K(0, "paid consulting"))}
    </>
  );
};

export default S32;
