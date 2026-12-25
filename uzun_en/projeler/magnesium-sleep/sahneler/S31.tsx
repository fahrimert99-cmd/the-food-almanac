// Sahne 31 — az magnezyum yiyenler daha çok kazanmış gibi: yalnızca bir ipucu. Ardından fon ve çıkar ilişkisi.
import React from "react";
import { Baslik, Etiket, IkonYol, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S31: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tKim = K(2, "worth knowing");
  const kart = (bas: number, x: number, renk: string, ust: string, alt: string) => {
    const [sc, al] = pop(t, bas, 0.55);
    return (
      <div style={{ position: "absolute", left: x, top: 790, width: 780, transform: `translate(-50%,0) scale(${sc})`, opacity: al,
        background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 24, padding: "14px 20px", textAlign: "center",
        boxShadow: "0 10px 26px rgba(48,40,34,0.18)", fontFamily: INTER, color: RENK.lacivert }}>
        <div style={{ fontWeight: 800, fontSize: 34, color: renk }}>{ust}</div>
        <div style={{ fontWeight: 700, fontSize: 28 }}>{alt}</div>
      </div>
    );
  };
  const [sc, al] = pop(t, K(1, "a clue"), 0.55);
  const a = al * sol(t, tKim - 0.2);
  return (
    <>
      <Kamera gorsel="tam/31" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])}>
        <Etiket t={t} bas={K(0, "little magnesium")} bitis={tKim - 0.2} capa={[650, 450]} konum={[320, 330]} renk={RENK.koyuYesil} metin="ATE LITTLE?" />
        <Etiket t={t} bas={K(1, "single rough question")} bitis={tKim - 0.2} capa={[1360, 690]} konum={[1420, 440]} renk={RENK.koyuYesil} metin="ONE ROUGH QUESTION" />
      </Kamera>
      <Baslik renk={RENK.lacivert} t={t} bas={K(0, "gain more")} bitis={tKim - 0.2} metin="GAINED MORE?" x={960} y={190} boyut={100} hiza="orta" />
      <div style={{ position: "absolute", left: 960, top: 840, transform: `translate(-50%,0) scale(${sc})`, opacity: a, whiteSpace: "nowrap",
        display: "flex", alignItems: "center", gap: 14, background: RENK.kagitAcik, border: `4px solid ${RENK.altin}`, borderRadius: 999,
        padding: "12px 34px", fontFamily: INTER, fontWeight: 800, fontSize: 34, color: RENK.lacivert }}>
        <IkonYol ad="soru" boyut={40} renk={RENK.altin} />
        A CLUE TO TEST, NOT A FINDING
      </div>
      <Baslik t={t} bas={tKim} metin="WHO WAS INVOLVED" x={960} y={180} boyut={100} hiza="orta" renk={RENK.koyuYesil} />
      {kart(K(3, "university institute"), 500, RENK.koyuYesil, "FUNDING", "A university institute")}
      {kart(K(3, "one of the authors"), 1400, RENK.mercan, "ONE AUTHOR", "Runs a research firm paid by supplement makers")}
    </>
  );
};

export default S31;
