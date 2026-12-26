// Sahne 21 — çeşit ve finansman notu: elma sandığı ortada, kartlar iki yanda.
import React from "react";
import { Etiket, INTER, Ikon, Kamera, RENK, SP, ANTON, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S21: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const gec = c[1].bas - 0.2;
  const kart = (bas: number, x: number, ust: string, alt: string, renk: string, bitis = 1e9) => {
    const [sc, al] = pop(t, bas, 0.55);
    return (
      <div style={{ position: "absolute", left: x - 215, top: 480, width: 430, transform: `scale(${sc})`, opacity: al * sol(t, bitis),
        background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 26, padding: "18px 14px 22px", textAlign: "center",
        boxShadow: "0 10px 26px rgba(48,40,34,0.18)" }}>
        <div style={{ fontFamily: ANTON, fontSize: 46, lineHeight: 1.2, color: renk, whiteSpace: "pre-line" }}>{ust}</div>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 26, lineHeight: 1.3, color: RENK.lacivert, marginTop: 8 }}>{alt}</div>
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/21" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 34, 1800])}>
        <Etiket t={t} bas={K(0, "Renetta")} capa={[965, 600]} konum={[260, 330]} metin="RENETTA CANADA" renk={RENK.altin} />
      </Kamera>
      {kart(K(0, "your supermarket"), 1650, "YOUR\nSUPERMARKET APPLE?", "may not do the same", RENK.mercan, gec)}
      <Ikon t={t} bas={K(0, "your supermarket") + 0.2} bitis={gec} ad="soru" x={1650} y={440} zemin={RENK.mercan} />
      {kart(K(1, "Italian growers"), 270, "ITALIAN\nGROWERS' GROUP", "supplied the fruit", RENK.lacivert)}
      {kart(K(1, "authors reported"), 1650, "NO CONFLICTS\nOF INTEREST", "reported by the authors", RENK.koyuYesil)}
    </>
  );
};

export default S21;
