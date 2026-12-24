// Sahne 50 — adım 1: meyve suyu yerine bütün meyve.
import React from "react";
import { ANTON, Baslik, Etiket, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// Adım rozeti: beş adımlık dizi
const Adim: React.FC<{ t: number; no: number; x: number; y: number }> = ({ t, no, x, y }) => {
  const [sc, al] = pop(t, 0.05, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: al, transform: `scale(${sc})`, transformOrigin: "0 50%", display: "flex",
      alignItems: "center", gap: 14, background: RENK.lacivert, borderRadius: 999, padding: "8px 28px 8px 8px", color: "#fff",
      fontFamily: INTER, fontWeight: 800, fontSize: 26, letterSpacing: 3 }}>
      <span style={{ width: 54, height: 54, borderRadius: "50%", background: RENK.altin, display: "flex", alignItems: "center",
        justifyContent: "center", fontFamily: ANTON, fontSize: 32, letterSpacing: 0 }}>{no}</span>
      STEP {no} OF 5
    </div>
  );
};

// Senkron hap
const Rozet: React.FC<{ t: number; bas: number; metin: string; x: number; y: number; renk?: string; boyut?: number; bitis?: number }> = ({
  t, bas, metin, x, y, renk = RENK.yesil, boyut = 34, bitis = 1e9 }) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: a, whiteSpace: "nowrap",
      background: RENK.kagitAcik, border: `3px solid ${renk}`, borderRadius: 999, padding: "10px 30px", fontFamily: INTER, fontWeight: 800,
      fontSize: boyut, letterSpacing: 1.5, color: RENK.murekkep, boxShadow: "0 8px 22px rgba(48,40,34,0.16)" }}>{metin}</div>
  );
};

const S50: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tDrain = K(3, "Drain");
  return (
    <>
      <Kamera gorsel="tam/50" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 20, 1840])}>
        <Etiket t={t} bas={K(2, "Fresh")} capa={[380, 720]} konum={[175, 500]} metin="FRESH" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "frozen")} capa={[560, 270]} konum={[1000, 300]} metin="FROZEN" renk={RENK.yesil} />
        <Etiket t={t} bas={K(2, "canned")} capa={[1180, 760]} konum={[1020, 500]} metin="CANNED" renk={RENK.altin} />
      </Kamera>
      <Adim t={t} no={1} x={56} y={56} />
      <Baslik t={t} bas={K(1, "whole fruit")} metin="WHOLE FRUIT OVER JUICE" x={960} y={112} boyut={74} hiza="orta" renk={RENK.koyuYesil} />
      <Rozet t={t} bas={K(2, "own juice")} metin="IN ITS OWN JUICE" x={1150} y={925} renk={RENK.altin} boyut={30} />
      <Rozet t={t} bas={K(2, "no added sugar")} metin="NO ADDED SUGAR" x={1545} y={925} renk={RENK.altin} boyut={30} />
      <Rozet t={t} bas={tDrain} metin="DRAIN IT WELL" x={720} y={925} renk={RENK.koyuYesil} />
    </>
  );
};

export default S50;
