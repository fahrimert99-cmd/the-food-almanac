// Sahne 41 — aynı renk kuralı tost için de geçerli.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S41: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tSon = K(2, "no need");
  const tKoyu = K(1, "very dark");
  const halka = eout(ilerle(t, tKoyu, 0.8));
  const [sc, al] = pop(t, K(2, "stop"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/41" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 40, 1830])}>
        {/* panel simgeleri (sahte yazı) için yama */}
        <div style={{ position: "absolute", left: 1310, top: 276, width: 176, height: 60, borderRadius: 10, display: "flex", alignItems: "center",
          justifyContent: "space-evenly", background: "repeating-linear-gradient(8deg, rgba(60,58,54,0.16) 0 1px, transparent 1px 5px), linear-gradient(95deg, #d6d5cf, #9d9c96)",
          boxShadow: "0 0 5px 3px rgba(178,177,171,0.9)", transform: "rotate(11deg)" }}>
          {[0, 1, 2].map((i) => <span key={i} style={{ width: 16, height: 16, borderRadius: "50%", background: "#55534e", border: "2px solid #e4e3de" }} />)}
        </div>
        <div style={{ position: "absolute", left: 1360, top: 325, width: 64, height: 30, borderRadius: 8, background: "#4a4945",
          boxShadow: "0 0 3px 2px rgba(74,73,69,0.9)", transform: "rotate(14deg)" }} />
        <Etiket t={t} bas={K(1, "light brown")} bitis={tSon - 0.2} capa={[480, 560]} konum={[360, 320]} metin="LIGHT: LESS" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "dark one")} bitis={tSon - 0.2} capa={[900, 540]} konum={[900, 300]} metin="DARK: MORE" renk="#6B3A1E" />
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }} opacity={halka * sol(t, tSon - 0.2)}>
          <ellipse cx={835} cy={640} rx={115} ry={85} fill="none" stroke={RENK.mercan} strokeWidth={8} strokeDasharray="22 14" />
        </svg>
        <Etiket t={t} bas={K(1, "hold")} bitis={tSon - 0.2} capa={[920, 690]} konum={[1010, 900]} metin="VERY DARK: MOST" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "color")} bitis={tSon - 0.2} metin="SAME COLOR RULE" x={650} y={175} boyut={96} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={tSon} metin="KEEP THE TOAST" x={650} y={175} boyut={110} hiza="orta" renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 650, top: 270, transform: `translateX(-50%) scale(${sc})`, opacity: al }}>
        <Hap metin="STOP A LITTLE EARLIER" renk={RENK.altin} boyut={36} />
      </div>
    </>
  );
};

export default S41;
