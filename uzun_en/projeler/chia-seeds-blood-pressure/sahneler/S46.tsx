// Sahne 46 — sade tohum seç, etikete bak.
import React from "react";
import { Baslik, Etiket, Hap, Kamera, Liste, RENK, SP, eout, ilerle, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S46: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const sade = K(2, "Plain seeds");
  return (
    <>
      <Kamera gorsel="tam/46" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [40, 20, 1840])}>
        <Etiket t={t} bas={K(0, "plain seeds")} capa={[690, 680]} konum={[250, 520]} metin="PLAIN SEEDS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "added sugar")} bitis={sade - 0.2} capa={[1180, 420]} konum={[1640, 320]} metin="ADDED SUGAR" renk={RENK.mercan} />
      </Kamera>
      <Baslik t={t} bas={K(0, "Choose")} metin="CHOOSE PLAIN SEEDS" x={960} y={95} boyut={86} hiza="orta" renk={RENK.koyuYesil} />
      <div style={{ position: "absolute", left: 1660, top: 620, transform: "translate(-50%,-50%)",
        opacity: eout(ilerle(t, K(1, "check"), 0.5)) * sol(t, sade - 0.2) }}>
        <Hap metin="CHECK NUTRITION FACTS" renk={RENK.lacivert} boyut={26} />
      </div>
      <div style={{ position: "absolute", left: 1510, top: 300, opacity: eout(ilerle(t, K(2, "you decide"), 0.5)) }}>
        <Hap metin="YOU DECIDE" renk={RENK.altin} boyut={32} />
      </div>
      <Liste t={t} x={1520} y={420} aralik={100} boyut={42} isaret="onay" genislik={360} ogeler={[
        { bas: K(2, "fruit"), metin: "Fruit" },
        { bas: K(2, "nuts"), metin: "Nuts" },
        { bas: K(2, "cinnamon"), metin: "Cinnamon" },
      ]} />
    </>
  );
};

export default S46;
