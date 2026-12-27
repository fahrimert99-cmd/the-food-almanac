// Sahne 46 — iyot: lite karışımda potasyum iyodür var, sodyumsuz üründe iyot bileşeni yok.
import React from "react";
import { ANTON, Baslik, Ikon, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const Kart: React.FC<{ t: number; bas: number; satirBas: number; x: number; ust: string; alt: string; renk: string }> = ({ t, bas, satirBas, x, ust, alt, renk }) => {
  const [sc, al] = pop(t, bas, 0.5);
  const [, al2] = pop(t, satirBas, 0.4);
  if (al <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: 96, width: 780, opacity: al * sol(t, 1e9), transform: `scale(${sc})`, textAlign: "center",
      background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 26, padding: "6px 0 8px", boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
      <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 3, color: RENK.lacivert }}>{ust}</div>
      <div style={{ fontFamily: ANTON, fontSize: 50, lineHeight: 1.2, color: renk, opacity: al2 }}>{alt}</div>
    </div>
  );
};

const S46: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/46" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 0, 1820])} />
      <Baslik t={t} bas={K(0, "iodine")} bitis={K(1, "lite blend") - 0.15} metin="CHECK IODINE" x={960} y={160} boyut={110} hiza="orta" renk={RENK.koyuYesil} />
      <Kart t={t} bas={K(1, "lite blend")} satirBas={K(1, "potassium iodide")} x={130} ust="LITE BLEND" alt="POTASSIUM IODIDE" renk={RENK.koyuYesil} />
      <Kart t={t} bas={K(2, "sodium free")} satirBas={K(2, "no iodine")} x={1010} ust="SODIUM-FREE SUBSTITUTE" alt="NO IODINE LISTED" renk={RENK.mercan} />
      <Ikon t={t} bas={K(1, "adds iodine")} ad="onay" x={140} y={110} boyut={80} />
      <Ikon t={t} bas={K(2, "no iodine")} ad="carpi" x={1780} y={150} boyut={80} zemin={RENK.mercan} />
    </>
  );
};

export default S46;
