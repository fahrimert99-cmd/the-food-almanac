import React from "react";
import { ANTON, Baslik, Etiket, INTER, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

// Normal şekerde büyük etki beklenmez
const S30: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const t1 = K(1, "It"), t2 = K(2, "So");
  const kart = (bas: number, sonuc: number, x: number, ust: string, alt: string, renk: string) => {
    const [sc, al] = pop(t, bas, 0.5);
    const [sc2, al2] = pop(t, sonuc, 0.5);
    return (
      <div style={{ position: "absolute", left: x - 330, top: 110, width: 660, height: 176, borderRadius: 26, background: RENK.kagitAcik,
        border: `4px solid ${renk}`, opacity: al * sol(t, t1 - 0.15), transform: `scale(${sc})`, textAlign: "center",
        boxShadow: "0 10px 24px rgba(48,40,34,0.16)" }}>
        <div style={{ marginTop: 20, fontFamily: INTER, fontWeight: 800, fontSize: 28, letterSpacing: 3, color: RENK.lacivert }}>{ust}</div>
        <div style={{ fontFamily: ANTON, fontSize: 56, lineHeight: 1.4, color: renk, opacity: al2, transform: `scale(${sc2})` }}>{alt}</div>
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/30" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 45, 1790])}>
        <Etiket t={t} bas={t1} capa={[1400, 590]} konum={[1660, 470]} metin="PSYLLIUM DRINK" renk={RENK.altin} />
      </Kamera>
      {kart(K(0, "normal blood"), K(0, "no meaningful"), 560, "NORMAL BLOOD SUGAR", "NO MEANINGFUL DROP", RENK.mercan)}
      {kart(K(0, "prediabetes"), K(0, "modest"), 1270, "PREDIABETES", "ONLY MODEST", RENK.altin)}
      <Baslik t={t} bas={K(1, "general")} bitis={t2 - 0.1} metin="NOT A GENERAL SUGAR BLOCKER" x={1000} y={200} boyut={90} renk={RENK.lacivert} hiza="orta" />
      <Ikon t={t} bas={K(1, "blocker")} bitis={t2 - 0.1} ad="carpi" x={960} y={310} boyut={90} zemin={RENK.mercan} />
      <Baslik t={t} bas={K(2, "sugar numbers")} metin="NORMAL SUGAR NUMBERS?" x={960} y={135} boyut={76} renk={RENK.lacivert} hiza="orta" />
      <Baslik t={t} bas={K(2, "don't expect")} metin="DON'T EXPECT A BIG CHANGE" x={960} y={240} boyut={92} renk={RENK.koyuYesil} hiza="orta" />
    </>
  );
};

export default S30;
