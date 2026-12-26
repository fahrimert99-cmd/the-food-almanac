// Sahne 14 — iki dönem: günde iki elma ya da elma aromalı içecek.
import React from "react";
import { ANTON, Baslik, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S14: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const kart = (bas: number, x: number, y: number, ust: string, alt: string, renk: string) => {
    const [sc, al] = pop(t, bas, 0.55);
    return (
      <div style={{ position: "absolute", left: x - 230, top: y, width: 460, boxSizing: "border-box", padding: "10px 16px 18px", textAlign: "center",
        background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 26, opacity: al, transform: `scale(${sc})`,
        boxShadow: "0 10px 26px rgba(48,40,34,0.16)" }}>
        <div style={{ fontFamily: ANTON, fontSize: 80, lineHeight: 1.15, color: renk }}>{ust}</div>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, color: RENK.lacivert }}>{alt}</div>
      </div>
    );
  };
  const hap = (bas: number, y: number, metin: string, renk: string) => {
    const [sc, al] = pop(t, bas, 0.5);
    return (
      <div style={{ position: "absolute", left: 1180, top: y, transform: `translateX(-50%) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
        background: renk, color: "#fff", borderRadius: 999, padding: "12px 30px", fontFamily: INTER, fontWeight: 800, fontSize: 30, letterSpacing: 1.5 }}>{metin}</div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/14" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 30, 1840])} />
      <Baslik t={t} bas={K(0, "eight")} metin={s.meta.baslik!.satirlar.join(" ")} x={900} y={130} boyut={100} hiza="orta" renk={RENK.lacivert} />
      {kart(K(0, "two apples"), 530, 290, "8 WEEKS", "+ 2 APPLES A DAY", RENK.koyuYesil)}
      {kart(K(1, "another"), 1180, 360, "8 WEEKS", "APPLE-FLAVORED DRINK", RENK.altin)}
      {hap(K(1, "matching"), 620, "MATCHING SUGAR", RENK.lacivert)}
      {hap(K(1, "almost no"), 710, "ALMOST NO FIBER", RENK.mercan)}
    </>
  );
};

export default S14;
