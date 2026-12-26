import React from "react";
import { Etiket, Hap, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

// Saat, fincan, manşet: kim dikkat etmeli ve ne zaman ölçmeli
const S03: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tKim = K(0, "who should be careful");
  const [sc, al] = pop(t, tKim, 0.5);
  return (
    <>
      <Kamera gorsel="tam/03" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        <Etiket t={t} bas={K(0, "when to take")} capa={[370, 450]} konum={[190, 330]} metin="WHEN?" renk={RENK.altin} boyut={36} />
        <Etiket t={t} bas={K(0, "your reading")} capa={[1640, 750]} konum={[1640, 500]} metin="YOUR READING" renk={RENK.yesil} />
      </Kamera>
      <Ikon t={t} bas={tKim} ad="soru" x={1630} y={180} boyut={110} zemin={RENK.mercan} />
      <div style={{ position: "absolute", left: 1630, top: 285, transform: `translate(-50%, 0) scale(${sc})`, opacity: al }}>
        <Hap metin="WHO SHOULD BE CAREFUL" renk={RENK.mercan} boyut={26} />
      </div>
    </>
  );
};

export default S03;
