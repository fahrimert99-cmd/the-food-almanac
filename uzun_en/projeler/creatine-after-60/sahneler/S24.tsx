// Sahne 24 — 2 yıllık, egzersizsiz deneme: net fayda yok.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S24: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const r = RENK.mercan;
  return (
    <>
      <Kamera gorsel="tam/24" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [10, 40, 1800])}>
        <Etiket t={t} bas={K(0, "Creatine")} capa={[575, 400]} konum={[660, 190]} metin="CREATINE" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "did not improve")} satirlar={["NO CLEAR", "BENEFIT"]} x={1040} y={180} boyut={112} />
      <Liste t={t} x={1050} y={440} aralik={92} boyut={42} isaret="carpi" ogeler={[
        { bas: K(0, "lean mass"), metin: "LEAN MASS", renk: r },
        { bas: K(0, "muscle function"), metin: "MUSCLE FUNCTION", renk: r },
        { bas: K(1, "bones"), metin: "BONES", renk: r },
        { bas: K(1, "falls"), metin: "FALLS", renk: r },
        { bas: K(1, "fractures"), metin: "FRACTURES", renk: r },
      ]} />
    </>
  );
};

export default S24;
