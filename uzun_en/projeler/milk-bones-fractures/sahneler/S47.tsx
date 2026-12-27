// Sahne 47 — kalsiyum bazı ilaçların emilimini engelleyebilir.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

// Görseldeki saat kadranında bozuk rakamlar var: temiz bir kadran çizilir
const Kadran = () => (
  <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
    <ellipse cx={815} cy={668} rx={141} ry={153} fill="#F3ECDB" stroke="#3A3024" strokeWidth={3} />
    {Array.from({ length: 12 }, (_, i) => {
      const a = (i * Math.PI) / 6, c = Math.sin(a), d = -Math.cos(a);
      return <line key={i} x1={815 + c * 108} y1={668 + d * 118} x2={815 + c * 128} y2={668 + d * 139} stroke="#2E261C" strokeWidth={i % 3 ? 4 : 8} strokeLinecap="round" />;
    })}
    <line x1={815} y1={668} x2={886} y2={597} stroke="#2E261C" strokeWidth={6} strokeLinecap="round" />
    <line x1={815} y1={668} x2={852} y2={580} stroke="#2E261C" strokeWidth={8} strokeLinecap="round" />
    <circle cx={815} cy={668} r={12} fill="#2E261C" />
  </svg>
);

const S47: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/47" pencere={kameraYolu(t, s.sure, [0, 14, 1870], [30, 66, 1760])}>
        <Kadran />
        <Etiket t={t} bas={K(1, "Calcium")} capa={[470, 330]} konum={[850, 210]} metin="CALCIUM" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "medicines")} capa={[320, 1080 - 260]} konum={[270, 960 - 30]} metin="SOME MEDICINES" renk={RENK.mercan} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "medicine detail")} satirlar={s.meta.baslik?.satirlar ?? ["TIMING", "MATTERS"]} x={1180} y={250} boyut={130} />
      <Not t={t} bas={K(1, "block")} metin="Can block absorption of:" x={1180} y={500} boyut={38} agirlik={800} />
      <Liste t={t} x={1180} y={580} aralik={100} boyut={36} isaret="nokta" genislik={700} ogeler={[
        { bas: K(1, "levothyroxine"), metin: "LEVOTHYROXINE (THYROID)", renk: RENK.mercan },
        { bas: K(1, "certain antibiotics"), metin: "CERTAIN ANTIBIOTICS", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S47;
