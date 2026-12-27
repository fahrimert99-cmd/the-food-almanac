// Sahne 57 — özet 2: etin yerine ne geçtiği önemli.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S57: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [s1, a1] = pop(t, K(1, "lower LDL"), 0.5);
  const [s2, a2] = pop(t, K(1, "much like"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/57" pencere={kameraYolu(t, s.sure, [70, 40, 1780], [40, 22, 1840])}>
        <Etiket t={t} bas={K(1, "Beans")} capa={[430, 450]} konum={[240, 280]} metin="BEANS" renk={RENK.yesil} boyut={32} />
        <Etiket t={t} bas={K(1, "soy")} capa={[740, 465]} konum={[640, 255]} metin="SOY" renk={RENK.yesil} boyut={32} />
        <Etiket t={t} bas={K(1, "nuts")} capa={[935, 430]} konum={[1090, 270]} metin="NUTS" renk={RENK.yesil} boyut={32} />
        <Etiket t={t} bas={K(1, "lean chicken")} capa={[1300, 580]} konum={[1350, 385]} metin="LEAN CHICKEN" renk={RENK.altin} boyut={32} />
        <Etiket t={t} bas={K(1, "lean beef")} capa={[1520, 700]} konum={[1700, 510]} metin="LEAN BEEF" renk={RENK.mercan} boyut={32} />
      </Kamera>
      <Baslik t={t} bas={K(0, "What replaces")} metin="THE SWAP MATTERS" x={960} y={118} boyut={92} hiza="orta" renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 620, top: 872, transform: `translateX(-50%) scale(${s1})`, opacity: a1 }}>
        <Hap metin="TEND TO LOWER LDL" renk={RENK.yesil} boyut={34} />
      </div>
      <div style={{ position: "absolute", left: 1390, top: 872, transform: `translateX(-50%) scale(${s2})`, opacity: a2 }}>
        <Hap metin="SIMILAR IN ONE TRIAL" renk={RENK.altin} boyut={34} />
      </div>
    </>
  );
};

export default S57;
