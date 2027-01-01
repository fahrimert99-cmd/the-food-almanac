// Sahne 3 — videonun iki sorusu.
import React from "react";
import { Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S03: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/03" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [60, 40, 1800])}>
        <Etiket t={t} bas={K(0, "drink")} capa={[730, 520]} konum={[300, 560]} metin="YOUR DRINK" renk={RENK.mercan} />
        <Etiket t={t} bas={K(0, "bones")} capa={[1360, 800]} konum={[1660, 520]} metin="BONES AFTER 60" renk={RENK.yesil} />
      </Kamera>
      <Liste t={t} x={1020} y={150} boyut={40} aralik={96} genislik={860} ogeler={[
        { bas: K(0, "whether"), metin: "Should you change your drink?", renk: RENK.altin },
        { bas: K(0, "what actually"), metin: "What protects bones after 60?" },
      ]} />
    </>
  );
};

export default S03;
