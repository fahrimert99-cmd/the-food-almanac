// Sahne 55 — kırılgan kişiler (kanıt zayıf); sonra önce yemek, açık için bir ölçek.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S55: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tYemek = K(1, "Food");
  const [sc, al] = pop(t, K(0, "evidence"), 0.5);
  return (
    <>
      <Kamera gorsel="tam/55" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 20, 1840])}>
        <Etiket t={t} bas={K(1, "much of the job")} capa={[1150, 360]} konum={[1550, 340]} metin="YOGURT" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "much of the job") + 0.25} capa={[550, 720]} konum={[250, 530]} metin="EGGS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "scoop")} capa={[1220, 800]} konum={[1610, 900]} metin="FOR THE GAP" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "Frail")} bitis={tYemek - 0.1} metin="FRAIL? MAY GAIN MORE" x={960} y={135} boyut={88}
        renk={RENK.lacivert} hiza="orta" />
      <div style={{ position: "absolute", left: 960, top: 905, transform: `translate(-50%, -50%) scale(${sc})`,
        opacity: al * sol(t, tYemek - 0.1) }}>
        <Hap metin="EVIDENCE STILL WEAK" renk={RENK.mercan} boyut={32} />
      </div>
      <Baslik t={t} bas={tYemek} metin="FOOD CAN DO MUCH" x={960} y={135} boyut={100} renk={RENK.koyuYesil} hiza="orta" />
    </>
  );
};

export default S55;
