// Sahne 54
import React from "react";
import { Baslik, Etiket, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S54: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/54" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 20, 1850])}>
        {/* ilaç kutusundaki sahte yazıyı örten yama */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <line x1={850} y1={453} x2={948} y2={504} stroke="#DEDCD3" strokeWidth={21} strokeLinecap="round" />
          <line x1={850} y1={456} x2={948} y2={507} stroke="#6E6A62" strokeOpacity={0.45} strokeWidth={13} strokeDasharray="1.5 6" />
        </svg>
        <Etiket t={t} bas={K(0, "higher levels")} capa={[560, 460]} konum={[250, 380]} metin="HIGHER LEVELS" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "balance")} capa={[1610, 290]} konum={[1640, 810]} metin="BALANCE" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "breathing")} capa={[760, 270]} konum={[1030, 140]} metin="SLEEP APNEA" renk={RENK.lacivert} />
        <Etiket t={t} bas={K(1, "medicines")} capa={[1020, 470]} konum={[1150, 880]} metin="MANY MEDICINES" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "After sixty")} metin="AFTER 60" x={60} y={170} boyut={112} renk={RENK.koyuYesil} />
    </>
  );
};

export default S54;
