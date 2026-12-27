import React from "react";
import { Hap, Kamera, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// Ekran koordinatında yaylanarak gelen hap (merkez x,y)
const PopHap: React.FC<{ t: number; bas: number; x: number; y: number; metin: string; renk?: string; boyut?: number; bitis?: number }> = ({
  t, bas, x, y, metin, renk = RENK.yesil, boyut = 30, bitis = 1e9,
}) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${sc})`, opacity: a }}>
      <Hap metin={metin} renk={renk} boyut={boyut} />
    </div>
  );
};

// Sahne 34 — köfte ve pastırma: günlük porsiyon başına risk.
const S34: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      {/* pencere alttaki sahte yazıyı ve kenar çizgilerini dışarıda bırakır */}
      <Kamera gorsel="tam/34" pencere={kameraYolu(t, s.sure, [100, 40, 1720], [125, 54, 1670])} />
      <PopHap t={t} bas={K(0, "Each daily serving")} x={960} y={80} metin="PER DAILY SERVING" renk={RENK.altin} />
      <PopHap t={t} bas={K(0, "unprocessed")} x={555} y={885} metin="UNPROCESSED RED MEAT" renk={RENK.mercan} />
      <VurguRozet t={t} bas={K(0, "11") - 0.1} vurgu="+11%" x={555} y={80} genislik={340} boyut={112} renk={RENK.mercan} />
      <PopHap t={t} bas={K(0, "coronary")} x={960} y={150} metin="CORONARY RISK" renk={RENK.lacivert} />
      <PopHap t={t} bas={K(0, "processed meat")} x={1420} y={885} metin="PROCESSED MEAT" renk={RENK.mercan} />
      <VurguRozet t={t} bas={K(0, "15") - 0.1} vurgu="+15%" x={1420} y={80} genislik={340} boyut={112} renk={RENK.mercan} />
    </>
  );
};

export default S34;
