// Sahne 43 — erken böbrek hastalığı fark edilmeyebilir: test iste.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S43: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const sor = K(1, "ask your doctor");
  const cipler = [
    { bas: K(1, "diabetes"), metin: "DIABETES", x: 80 },
    { bas: K(1, "not sure"), metin: "NOT SURE?", x: 390 },
  ];
  return (
    <>
      <Kamera gorsel="tam/43" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 40, 1780])}>
        <Etiket t={t} bas={K(1, "high blood pressure")} capa={[430, 560]} konum={[330, 420]} metin="HIGH BLOOD PRESSURE" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "kidney test")} capa={[940, 860]} konum={[520, 900]} metin="RECENT KIDNEY TEST" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "daily shakes")} capa={[1370, 620]} konum={[1640, 880]} metin="DAILY SHAKES" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "Early kidney disease")} bitis={sor - 0.25} metin="OFTEN UNNOTICED" x={80} y={170} boyut={92} renk={RENK.lacivert} />
      <Baslik t={t} bas={sor} metin="ASK YOUR DOCTOR" x={80} y={170} boyut={92} renk={RENK.koyuYesil} />
      {cipler.map((c) => {
        const [sc, al] = pop(t, c.bas, 0.5);
        return (
          <div key={c.metin} style={{ position: "absolute", left: c.x, top: 250, opacity: al * sol(t, 1e9), transform: `scale(${sc})` }}>
            <Hap metin={c.metin} renk={RENK.mercan} boyut={28} />
          </div>
        );
      })}
    </>
  );
};

export default S43;
