// Sahne 3 — videonun üç sorusu.
import React from "react";
import { Baslik, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S03: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/03" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 40, 1810])}>
        <Etiket t={t} bas={K(0, "pharmacist")} capa={[1280, 780]} konum={[1680, 610]} metin="PHARMACIST" renk={RENK.lacivert} />
      </Kamera>
      <Baslik t={t} bas={K(0, "By the end")} metin="BY THE END" x={1110} y={150} boyut={80} renk={RENK.koyuYesil} />
      <Liste t={t} x={1110} y={230} aralik={90} boyut={40} genislik={740} ogeler={[
        { bas: K(0, "how much"), metin: "HOW MUCH" },
        { bas: K(0, "which form"), metin: "WHICH FORM" },
        { bas: K(0, "what to ask"), metin: "WHAT TO ASK" },
      ]} />
    </>
  );
};

export default S03;
