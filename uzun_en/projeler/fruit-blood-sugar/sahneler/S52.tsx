// Sahne 52 — kuru meyve: aynı karbonhidrat iki yemek kaşığı.
import React from "react";
import { Baslik, Etiket, Kamera, ANTON, INTER, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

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

const S52: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/52" pencere={kameraYolu(t, s.sure, [60, 34, 1800], [0, 0, 1920])}>
        <Etiket t={t} bas={K(0, "dried fruit")} capa={[560, 500]} konum={[210, 260]} metin="DRIED FRUIT" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "same amount")} bitis={K(0, "two tablespoons") - 0.2} metin="SAME CARBS" x={960} y={112} boyut={90} hiza="orta" renk={RENK.lacivert} />
      <VurguRozet t={t} bas={K(0, "two tablespoons")} vurgu="2 TBSP" not="same carbohydrate amount" x={960} y={28} boyut={96} genislik={430}
        renk={RENK.mercan} />
      <Rozet t={t} bas={K(1, "Measure")} metin="MEASURE IT ONCE" x={960} y={890} renk={RENK.koyuYesil} boyut={40} />
    </>
  );
};

export default S52;
