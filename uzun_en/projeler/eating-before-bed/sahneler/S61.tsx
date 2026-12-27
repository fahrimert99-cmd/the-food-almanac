// Sahne 61 — ilaç düşük kan şekeri yapabiliyorsa planlı atıştırmalık.
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S61: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const karar = K(1, "Make that decision");
  return (
    <>
      <Kamera gorsel="tam/61" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 26, 1840])}>
        {/* ölçüm cihazındaki sahte yazıları kapat */}
        <div style={{ position: "absolute", left: 1170, top: 628, width: 52, height: 36, transform: "rotate(16deg)",
          borderRadius: 12, background: "radial-gradient(closest-side, #5d6063 75%, rgba(93,96,99,0) 100%)" }} />
        <div style={{ position: "absolute", left: 1242, top: 650, width: 62, height: 44, transform: "rotate(16deg)",
          borderRadius: 14, background: "radial-gradient(closest-side, #5d6063 75%, rgba(93,96,99,0) 100%)" }} />
        <Etiket t={t} bas={K(0, "low blood sugar")} capa={[1330, 560]} konum={[1640, 290]} metin="LOW BLOOD SUGAR" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "planned snack")} capa={[640, 570]} konum={[275, 320]} metin="PLANNED SNACK" renk={RENK.yesil} />
      </Kamera>
      <Baslik t={t} bas={K(0, "medicine")} bitis={karar - 0.15} metin="CHECK YOUR MEDICINE" x={960} y={95} boyut={78} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={karar} metin="DECIDE WITH YOUR CARE TEAM" x={960} y={95} boyut={78} hiza="orta" renk={RENK.koyuYesil} />
    </>
  );
};

export default S61;
