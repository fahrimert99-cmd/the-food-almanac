// Sahne 50
import React from "react";
import { Baslik, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S50: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/50" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1820])}>
        <Etiket t={t} bas={K(1, "night lights")} capa={[715, 805]} konum={[270, 880]} metin="NIGHT LIGHT" renk={RENK.altin} />
        <Etiket t={t} bas={K(1, "night lights") + 0.25} capa={[1052, 690]} konum={[1660, 690]} metin="NIGHT LIGHT" renk={RENK.altin} />
      </Kamera>
      <Baslik t={t} bas={K(0, "night path")} metin="SAFE NIGHT" x={60} y={220} boyut={88} renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "safe")} metin="PATH" x={60} y={320} boyut={88} renk={RENK.koyuYesil} />
      <Liste t={t} x={60} y={420} aralik={100} boyut={29} isaret="onay" genislik={440} ogeler={[
        { bas: K(1, "Clear loose"), metin: "Clear loose rugs" },
        { bas: K(1, "use night"), metin: "Use night lights" },
        { bas: K(1, "sit on"), metin: "Sit on the bed edge" },
        { bas: K(1, "before standing"), metin: "Then stand up" },
      ]} />
    </>
  );
};

export default S50;
