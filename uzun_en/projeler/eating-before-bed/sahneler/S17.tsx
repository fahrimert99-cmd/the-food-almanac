// Sahne 17 — sıra sabitti: güçlü ipucu, kesin yanıt değil.
import React from "react";
import { AdimAkisi, Baslik, Hap, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S17: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tHer = K(0, "always came first"), tRast = K(0, "not in random order"), tIp = K(1, "strong hint"), tSon = K(1, "not a final answer");
  const [sc, al] = pop(t, tRast, 0.5);
  return (
    <>
      <Kamera gorsel="tam/17" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])} />
      <div style={{ opacity: sol(t, tIp - 0.3) }}>
        <AdimAkisi t={t} x={960} y={90} boyut={34} adimlar={[
          { bas: K(0, "six o'clock"), metin: "6 PM DINNER", renk: RENK.koyuYesil },
          { bas: tHer, metin: "ALWAYS FIRST", renk: RENK.altin },
        ]} />
      </div>
      <div style={{ position: "absolute", left: 1640, top: 250, transform: `translate(-50%,0) scale(${sc})`, opacity: al * sol(t, tIp - 0.3) }}>
        <Hap metin="NOT RANDOM" renk={RENK.mercan} boyut={32} />
      </div>
      <Baslik t={t} bas={tIp} metin="STRONG HINT," x={850} y={92} boyut={74} renk={RENK.koyuYesil} hiza="sag" />
      <Baslik t={t} bas={tSon} metin="NOT A FINAL ANSWER" x={880} y={92} boyut={74} renk={RENK.mercan} />
    </>
  );
};

export default S17;
