// Sahne 35 — tetikleyiciler: her biri söylendiğinde kendi nesnesine etiket.
import React from "react";
import { Etiket, Hap, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S35: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(0, "fatty food"), 0.5);
  const m = RENK.mercan;
  return (
    <>
      <Kamera gorsel="tam/35" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1840])}>
        <Etiket t={t} bas={K(0, "alcohol")} capa={[1520, 440]} konum={[1745, 250]} metin="ALCOHOL" renk={m} />
        <Etiket t={t} bas={K(0, "coffee")} capa={[1150, 710]} konum={[1340, 610]} metin="COFFEE" renk={m} />
        <Etiket t={t} bas={K(0, "chocolate")} capa={[900, 520]} konum={[900, 175]} metin="CHOCOLATE" renk={m} />
        <Etiket t={t} bas={K(0, "mint")} capa={[520, 880]} konum={[200, 900]} metin="MINT" renk={m} />
        <Etiket t={t} bas={K(0, "spicy")} capa={[880, 880]} konum={[1150, 915]} metin="SPICY FOOD" renk={m} />
        <Etiket t={t} bas={K(0, "tomatoes")} capa={[260, 420]} konum={[175, 180]} metin="TOMATOES" renk={m} />
        <Etiket t={t} bas={K(0, "citrus")} capa={[1190, 300]} konum={[1230, 90]} metin="CITRUS" renk={m} />
      </Kamera>
      {/* görselde nesnesi olmayan: yağlı yiyecek */}
      <div style={{ position: "absolute", left: 1765, top: 760, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
        <Hap metin="FATTY FOOD" renk={m} />
      </div>
      <div style={{ position: "absolute", left: 56, top: 24, opacity: pop(t, K(1, "Your own list"), 0.5)[1], background: RENK.lacivert,
        borderRadius: 999, padding: "8px 30px", fontFamily: INTER, fontWeight: 800, fontSize: 30, color: "#fff" }}>
        Your list may be shorter
      </div>
    </>
  );
};

export default S35;
