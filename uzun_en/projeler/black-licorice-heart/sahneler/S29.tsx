// Sahne 29 — aynı şeker bazılarını daha sert etkiler.
import React from "react";
import { BaslikBlok, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S29: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/29" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [90, 50, 1760])}>
        {/* manşetteki sahte etiket: kumaş rengi yama */}
        <div style={{ position: "absolute", left: 952, top: 708, width: 92, height: 62, transform: "rotate(-38deg)",
          borderRadius: 14, boxShadow: "0 0 7px 3px rgba(190,188,176,0.9)",
          background: "repeating-linear-gradient(0deg, rgba(70,66,56,0.22) 0 1.5px, transparent 1.5px 6px), repeating-linear-gradient(90deg, rgba(70,66,56,0.18) 0 1.5px, transparent 1.5px 6px), #C2C0B3" }} />
        <Etiket t={t} bas={K(0, "large daily amount")} bitis={K(1, "If you") - 0.2} capa={[1360, 710]} konum={[1540, 540]} metin="A LARGE DAILY AMOUNT" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "your pressure")} capa={[975, 750]} konum={[1500, 540]} metin="YOUR BLOOD PRESSURE" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "same candy")} satirlar={["SAME CANDY,", "HARDER ON SOME"]} x={1850} y={230} boyut={92} hiza="sag" />
    </>
  );
};

export default S29;
