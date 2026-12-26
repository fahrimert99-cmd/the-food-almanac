// Sahne 35 — neyin ölçüldüğü / neyin gösterilmediği: kalp ve elma ortada, iki yan sütun.
import React from "react";
import { Baslik, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const Hap: React.FC<{ t: number; bas: number; x: number; y: number; renk: string; metin: string }> = ({ t, bas, x, y, renk, metin }) => {
  const [sc, al] = pop(t, bas, 0.5);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, 0) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
      background: RENK.kagitAcik, border: `4px solid ${renk}`, borderRadius: 999, padding: "14px 32px", fontFamily: INTER, fontWeight: 800,
      fontSize: 32, letterSpacing: 1.5, color: RENK.murekkep, boxShadow: "0 8px 22px rgba(48,40,34,0.16)" }}>{metin}</div>
  );
};

const S35: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/35" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])} />
      <Baslik t={t} bas={K(0, "measured")} metin="MEASURED" x={340} y={260} boyut={84} hiza="orta" renk={RENK.koyuYesil} />
      <Hap t={t} bas={K(0, "cholesterol")} x={340} y={340} renk={RENK.yesil} metin="CHOLESTEROL" />
      <Hap t={t} bas={K(0, "other markers")} x={340} y={440} renk={RENK.yesil} metin="OTHER MARKERS" />
      <Baslik t={t} bas={K(1, "did not show")} metin="NOT SHOWN" x={1610} y={260} boyut={84} hiza="orta" renk={RENK.mercan} />
      <Hap t={t} bas={K(1, "heart attacks")} x={1630} y={340} renk={RENK.mercan} metin="FEWER HEART ATTACKS" />
      <Hap t={t} bas={K(1, "strokes")} x={1630} y={440} renk={RENK.mercan} metin="FEWER STROKES" />
      <Baslik t={t} bas={K(2, "Answering")} metin="THAT WOULD TAKE" x={340} y={620} boyut={52} hiza="orta" renk={RENK.lacivert} />
      <Hap t={t} bas={K(2, "far larger")} x={340} y={680} renk={RENK.altin} metin="FAR LARGER STUDIES" />
      <Hap t={t} bas={K(2, "much longer")} x={340} y={780} renk={RENK.altin} metin="MUCH LONGER ONES" />
    </>
  );
};

export default S35;
