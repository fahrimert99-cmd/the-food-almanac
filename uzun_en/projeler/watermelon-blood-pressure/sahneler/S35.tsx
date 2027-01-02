// Sahne 35 — 3 gram için yaklaşık on bardak (görselden kırpılan tek kâse on kez)
import React from "react";
import { AbsoluteFill, ANTON, Baslik, eout, ilerle, Img, kelimeZamani, pop, RENK, SP, sol, staticFile } from "../kutuphane";

const S35: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tDoz = K(0, "3 to 9"), tReach = K(1, "3 grams"), tTen = K(1, "ten"), tEvery = K(2, "Every");
  const pE = eout(ilerle(t, tEvery, 0.4));
  const W = 270, k = W / 300; // kırpım: x 148..448, y 450..720
  return (
    <AbsoluteFill style={{ background: "#F7F5EE" }}>
      {/* deneme dozu */}
      <div style={{ opacity: sol(t, tReach - 0.25) }}>
        <Baslik t={t} bas={K(0, "citrulline")} metin="IN THE CITRULLINE TRIALS" x={960} y={380} boyut={36} renk={RENK.altin} hiza="orta" font="inter" aralik={5} />
        <Baslik t={t} bas={tDoz} metin="3–9 G A DAY" x={960} y={540} boyut={200} renk={RENK.koyuYesil} hiza="orta" />
      </div>
      <Baslik t={t} bas={tReach} metin="3 G FROM FRUIT?" x={960} y={190} boyut={100} renk={RENK.lacivert} hiza="orta" bitis={tTen - 0.1} />
      <Baslik t={t} bas={tTen} metin={s.meta.baslik!.satirlar.join(" ")} x={960} y={190} boyut={128} renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={tTen + 0.4} metin={s.meta.baslik!.not!} x={960} y={300} boyut={36} renk={RENK.lacivert} hiza="orta" font="inter" />
      {Array.from({ length: 10 }, (_, i) => {
        const bas = i === 0 ? tReach + 0.2 : tTen + (i - 1) * 0.1;
        const [sc, al] = pop(t, bas, 0.45);
        if (al <= 0) return null;
        const x = 960 + ((i % 5) - 2) * 320, y = 485 + Math.floor(i / 5) * 258;
        return (
          <div key={i} style={{ position: "absolute", left: x - W / 2, top: y - (270 * k) / 2, width: W, height: 270 * k, overflow: "hidden",
            opacity: al, transform: `scale(${sc})`, borderRadius: 30, border: `4px solid ${RENK.altin}`, boxSizing: "border-box" }}>
            <Img src={staticFile("img/tam/35.jpg")} style={{ position: "absolute", width: 1920 * k, height: 1080 * k, left: -148 * k, top: -450 * k }} />
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 960, top: 912, opacity: pE, transform: `translate(-50%, -50%) scale(${1.3 - 0.3 * pE})`,
        background: RENK.mercan, color: "#fff", borderRadius: 18, padding: "0 44px", fontFamily: ANTON, fontSize: 60, whiteSpace: "nowrap" }}>EVERY DAY</div>
    </AbsoluteFill>
  );
};
export default S35;
