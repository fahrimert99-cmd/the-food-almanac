// Sahne 27 — ders "daha çok peynir" değil: peynir ve tereyağı birbirinin yerine geçmez.
import React from "react";
import { Baslik, Etiket, Hap, IkonYol, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S27: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSonra = K(2, "Later");
  const [sE, aE] = pop(t, K(1, "not interchangeable"), 0.5);
  const [sS, aS] = pop(t, K(2, "how big"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/27" pencere={kameraYolu(t, s.sure, [60, 30, 1820], [130, 70, 1680])}>
        <Etiket t={t} bas={K(1, "cheese")} capa={[830, 480]} konum={[370, 380]} metin="CHEESE" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "butter")} capa={[1400, 370]} konum={[1640, 540]} metin="BUTTER" renk={RENK.mercan} />
        <div style={{ position: "absolute", left: 935, top: 335, width: 96, height: 96, borderRadius: "50%", background: RENK.lacivert,
          border: `4px solid ${RENK.kagitAcik}`, display: "flex", alignItems: "center", justifyContent: "center",
          transform: `translate(-50%,-50%) scale(${sE})`, opacity: aE, color: "#fff" }}>
          <svg width={60} height={60} viewBox="0 0 60 60" stroke="#fff" strokeWidth={7} strokeLinecap="round"><path d="M12 22 H48 M12 38 H48 M39 9 L21 51" fill="none" /></svg>
        </div>
      </Kamera>
      <Baslik t={t} bas={K(0, "not to eat")} bitis={K(1, "It is") - 0.1} metin="NOT “EAT MORE CHEESE”" x={960} y={120} boyut={80} renk={RENK.mercan} hiza="orta" />
      <Baslik t={t} bas={K(1, "not interchangeable")} bitis={tSonra - 0.1} metin="NOT INTERCHANGEABLE" x={960} y={120} boyut={80} renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={K(2, "sensible portion")} metin="A SENSIBLE PORTION?" x={960} y={120} boyut={80} renk={RENK.lacivert} hiza="orta" />
      <div style={{ position: "absolute", left: 90, top: 840, transform: `scale(${sS})`, opacity: aS, transformOrigin: "0 50%",
        display: "flex", alignItems: "center", gap: 14 }}>
        <Hap metin="COMING UP LATER" renk={RENK.altin} />
        <IkonYol ad="ok" boyut={52} renk={RENK.lacivert} />
      </div>
    </>
  );
};

export default S27;
