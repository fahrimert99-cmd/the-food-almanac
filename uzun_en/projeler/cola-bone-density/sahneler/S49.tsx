// Sahne 49 — takviyeler: önce doktora/eczacıya sor; etkileşim ve çok yüksek alımın riski.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S49: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tGec = K(1, "They") - 0.1;
  const haplar = [
    { bas: K(1, "interact"), metin: "CAN INTERACT WITH MEDICINES", renk: RENK.altin, x: 520 },
    { bas: K(1, "kidney"), metin: "VERY HIGH INTAKE: KIDNEY STONES", renk: RENK.mercan, x: 1370 },
  ];
  return (
    <>
      <Kamera gorsel="tam/49" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 10, 1860])}>
        <Etiket t={t} bas={K(0, "Supplements")} capa={[330, 600]} konum={[180, 450]} metin="SUPPLEMENTS" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "ask")} bitis={tGec} metin="ASK FIRST" x={960} y={75} boyut={100} renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={K(0, "doctor")} bitis={tGec} metin="your doctor or pharmacist" x={960} y={160} boyut={34} renk={RENK.lacivert} hiza="orta" font="inter" />
      {haplar.map((h) => {
        const [sc, al] = pop(t, h.bas, 0.5);
        return (
          <div key={h.metin} style={{ position: "absolute", left: h.x, top: 120, opacity: al, transform: `translateX(-50%) scale(${sc})` }}>
            <Hap metin={h.metin} renk={h.renk} boyut={30} />
          </div>
        );
      })}
    </>
  );
};

export default S49;
