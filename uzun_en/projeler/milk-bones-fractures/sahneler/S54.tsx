// Sahne 54 — süt içenlerle ilgili büyük çalışmalar uyuşmuyor; hiçbiri neden kanıtlamaz.
import React from "react";
import { Baslik, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const Sonuc: React.FC<{ t: number; bas: number; x: number; ust: string; alt: string; renk: string }> = ({ t, bas, x, ust, alt, renk }) => {
  const [sc, al] = pop(t, bas, 0.55);
  return (
    <div style={{ position: "absolute", left: x - 215, top: 545, width: 430, transform: `scale(${sc})`, opacity: al, textAlign: "center",
      background: RENK.kagitAcik, border: `4px solid ${renk}`, borderRadius: 24, padding: "12px 0 14px", fontFamily: INTER,
      boxShadow: "0 10px 26px rgba(48,40,34,0.22)" }}>
      <div style={{ fontWeight: 800, fontSize: 38, color: renk }}>{ust}</div>
      <div style={{ fontWeight: 700, fontSize: 24, color: RENK.lacivert }}>{alt}</div>
    </div>
  );
};

const S54: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(2, "None"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/54" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 20, 1840])}>
        {/* sağ alttaki sahte imzayı kâğıt rengiyle ört */}
        <div style={{ position: "absolute", left: 1610, top: 950, width: 240, height: 66, background: "#F6F1E6", borderRadius: 30,
          boxShadow: "0 0 14px 8px #F6F1E6" }} />
      </Kamera>
      <Baslik t={t} bas={K(0, "Large studies")} metin="MILK STUDIES DISAGREE" x={960} y={132} boyut={84} renk={RENK.lacivert} hiza="orta" />
      <Sonuc t={t} bas={K(1, "fewer")} x={450} ust="FEWER" alt="SLIGHTLY FEWER HIP FRACTURES" renk={RENK.yesil} />
      <Sonuc t={t} bas={K(1, "no difference")} x={960} ust="NO DIFFERENCE" alt="IN SOME STUDIES" renk={RENK.gri} />
      <Sonuc t={t} bas={K(1, "Swedish")} x={1470} ust="MORE" alt="SWEDISH STUDY, WOMEN" renk={RENK.mercan} />
      <div style={{ position: "absolute", left: 960, top: 835, transform: `translate(-50%, 0) scale(${sc})`, opacity: al, whiteSpace: "nowrap",
        background: RENK.lacivert, color: "#fff", borderRadius: 999, padding: "14px 44px", fontFamily: INTER, fontWeight: 800, fontSize: 40,
        letterSpacing: 2 }}>NONE CAN PROVE CAUSE</div>
    </>
  );
};

export default S54;
