// Sahne 24 — terazi: hafif risk düşüşü, verinin kaynağı, deneme süreleri.
import React from "react";
import { ANTON, Baslik, Etiket, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S24: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const kart = (bas: number, ust: string, alt: string, x: number) => {
    const [sc, al] = pop(t, bas, 0.55);
    if (al <= 0) return null;
    return (
      <div style={{ position: "absolute", left: x, top: 790, width: 640, transform: `translate(-50%, 0) scale(${sc})`, opacity: al,
        background: "#FCF8EC", border: `4px solid ${RENK.lacivert}`, borderRadius: 26, padding: "12px 0 16px", textAlign: "center",
        boxShadow: "0 10px 26px rgba(48,40,34,0.22)", color: RENK.lacivert }}>
        <div style={{ fontFamily: ANTON, fontSize: 52, lineHeight: 1.2, color: RENK.koyuYesil }}>{ust}</div>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 26 }}>{alt}</div>
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/24" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 15, 1860])}>
        <Etiket t={t} bas={K(0, "strokes")} capa={[1400, 560]} konum={[1710, 340]} metin="STROKE · HEART" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "probably")} metin="PROBABLY" x={60} y={180} boyut={68} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "lower")} metin="LOWER RISK" x={60} y={256} boyut={68} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(0, "slightly")} metin="SLIGHTLY" x={60} y={332} boyut={68} renk={RENK.lacivert} />
      {kart(K(1, "large China"), "LARGE CHINA STUDY", "much of the event data", 370)}
      {kart(K(2, "two months"), "2 MONTHS → NEARLY 5 YEARS", "length of the trials", 1530)}
    </>
  );
};

export default S24;
