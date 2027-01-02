// Sahne 55 — meyvenin kendisi: pilot deneme ve meyve suyu sonucu.
import React from "react";
import { Baslik, Etiket, INTER, ANTON, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S55: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [l1, l2] = s.meta.baslik!.satirlar;
  const kart = (bas: number, ust: string, ana: string, alt: string, y: number) => {
    const [sc, al] = pop(t, bas, 0.55);
    return (
      <div style={{ position: "absolute", left: 1260, top: y, width: 600, padding: "18px 0 22px", textAlign: "center", opacity: al,
        transform: `scale(${sc})`, background: "#FCF8EC", border: `4px solid ${RENK.mercan}`, borderRadius: 26,
        boxShadow: "0 10px 26px rgba(48,40,34,0.16)" }}>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 26, letterSpacing: 3, color: RENK.altin }}>{ust}</div>
        <div style={{ fontFamily: ANTON, fontSize: 56, lineHeight: 1.25, color: RENK.mercan }}>{ana}</div>
        <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 24, color: RENK.lacivert }}>{alt}</div>
      </div>
    );
  };
  return (
    <>
      <Kamera gorsel="tam/55" pencere={kameraYolu(t, s.sure, [40, 40, 1840], [0, 20, 1920])}>
        <Etiket t={t} bas={K(0, "fruit")} capa={[370, 650]} konum={[270, 380]} metin="THE FRUIT" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "juice")} capa={[760, 400]} konum={[1070, 190]} metin="JUICE" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "fruit")} metin={l1} x={1560} y={170} boyut={88} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "less")} metin={l2} x={1560} y={290} boyut={112} hiza="orta" renk={RENK.koyuYesil} />
      {kart(K(1, "no clear"), "2025 PILOT TRIAL", "NO CLEAR DIFFERENCE", "TWO CUPS A DAY", 400)}
      {kart(K(1, "did not help"), "JUICE", "DID NOT HELP", "HEALTHY WOMEN AFTER MENOPAUSE", 640)}
    </>
  );
};

export default S55;
