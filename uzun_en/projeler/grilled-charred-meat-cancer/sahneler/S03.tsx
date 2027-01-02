// Sahne 3 — vaat: çok daha az kömürle, az pişirmeden ızgara.
import React from "react";
import { BaslikBlok, Etiket, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

// Termometrenin bozuk rakamlarını temiz bir kadranla örter
const Kadran = () => (
  <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
    <circle cx={1290} cy={392} r={60} fill="#F4F2EC" />
    {Array.from({ length: 24 }, (_, i) => {
      const a = (i / 24) * Math.PI * 2;
      return <line key={i} x1={1290 + 46 * Math.cos(a)} y1={392 + 46 * Math.sin(a)} x2={1290 + 55 * Math.cos(a)} y2={392 + 55 * Math.sin(a)} stroke="#33302c" strokeWidth={i % 3 ? 2 : 4} />;
    })}
    <line x1={1260} y1={420} x2={1315} y2={372} stroke="#33302c" strokeWidth={5} strokeLinecap="round" />
    <circle cx={1290} cy={392} r={9} fill="#33302c" />
  </svg>
);

const S03: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/03" pencere={kameraYolu(t, s.sure, [30, 10, 1820], [80, 25, 1750])}>
        <Kadran />
        <Etiket t={t} bas={K(0, "without undercooking")} capa={[1300, 345]} konum={[1500, 170]} metin="NO UNDERCOOKING" renk={RENK.yesil} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "grill")} satirlar={["GRILL WITH", "LESS CHAR"]} x={70} y={170} boyut={92} />
      <Ikon t={t} bas={K(0, "much less") + 0.1} ad="onay" x={130} y={420} />
    </>
  );
};

export default S03;
