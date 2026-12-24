// Sahne 58 — böbrek hastalığında potasyum: meyve tabağı + stetoskop.
import React from "react";
import { Etiket, Hap, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S58: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const [sc, al] = pop(t, K(1, "how much"), 0.55);
  return (
    <>
      <Kamera gorsel="tam/58" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])}>
        <Etiket t={t} bas={K(0, "potassium")} capa={[520, 340]} konum={[380, 200]} metin="WATCH POTASSIUM" renk={RENK.mercan} boyut={34} />
        <Etiket t={t} bas={K(0, "many fruits")} capa={[930, 420]} konum={[960, 180]} metin="IN MANY FRUITS" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "doctor or dietitian")} capa={[1650, 300]} konum={[1500, 190]} metin="DOCTOR OR DIETITIAN" renk={RENK.yesil} />
      </Kamera>
      <div style={{ position: "absolute", left: 960, top: 910, transform: `translate(-50%, -50%) scale(${sc})`, opacity: al }}>
        <Hap metin="WHICH ONES + HOW MUCH" renk={RENK.yesil} boyut={34} />
      </div>
    </>
  );
};

export default S58;
