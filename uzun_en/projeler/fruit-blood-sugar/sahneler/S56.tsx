// Sahne 56 — güvenlik: insülin / sülfonilüre ve meyve suyu.
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, ANTON, INTER, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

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

const S56: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tPlan = K(2, "Don't remove");
  const pKamis = eout(ilerle(t, 0.1, 0.5));
  return (
    <>
      <Kamera gorsel="tam/56" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1840])}>
        {/* kutu, meyve suyu kutusu gibi okunsun diye pipet eklendi */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: pKamis }}>
          <polyline points="478,372 478,235 560,185" fill="none" stroke={RENK.murekkep} strokeWidth={28} strokeLinejoin="round" />
          <polyline points="478,372 478,235 560,185" fill="none" stroke="#FCF8EC" strokeWidth={19} strokeLinejoin="round" />
          <polyline points="478,368 478,235 558,186" fill="none" stroke={RENK.mercan} strokeWidth={19} strokeDasharray="18 22" strokeLinejoin="round" />
        </svg>
        <Etiket t={t} bas={K(1, "insulin")} capa={[775, 330]} konum={[990, 230]} metin="INSULIN" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(1, "juice")} capa={[400, 640]} konum={[200, 250]} metin="JUICE" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "safety")} metin="SAFETY FIRST" x={1500} y={200} boyut={112} hiza="orta" renk={RENK.mercan} />
      <Ikon t={t} bas={K(0, "notes")} ad="uyari" x={1500} y={350} zemin={RENK.mercan} boyut={104} />
      <Rozet t={t} bas={K(1, "insulin")} metin="ON INSULIN" x={1500} y={480} renk={RENK.lacivert} />
      <Rozet t={t} bas={K(1, "sulfonylurea")} metin="OR A SULFONYLUREA" x={1500} y={565} renk={RENK.lacivert} />
      <Rozet t={t} bas={K(1, "treating low")} metin="JUICE MAY TREAT A LOW" x={1500} y={680} renk={RENK.altin} />
      <Rozet t={t} bas={tPlan} metin="DON'T DROP IT FROM YOUR PLAN" x={1440} y={805} renk={RENK.mercan} />
      <Rozet t={t} bas={K(2, "talking")} metin="TALK TO YOUR DOCTOR FIRST" x={1440} y={900} renk={RENK.koyuYesil} />
    </>
  );
};

export default S56;
