// Sahne 5 — nitrit ne yapar: sağda üç madde, solda mahzen.
import React from "react";
import { BaslikBlok, Etiket, Kamera, Liste, Not, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S05: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/05" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 30, 1820])}>
        <Etiket t={t} bas={K(1, "ham")} capa={[760, 520]} konum={[930, 660]} metin="HAM" renk={RENK.mercan} />
        <Etiket t={t} bas={K(1, "cold cuts")} capa={[500, 835]} konum={[240, 700]} metin="COLD CUTS" renk={RENK.mercan} />
      </Kamera>
      <Not t={t} bas={K(0, "old way")} metin="An old way of preserving meat" x={1180} y={180} boyut={36} renk={RENK.altin} agirlik={800} />
      <BaslikBlok t={t} bas={K(1, "Nitrite")} satirlar={["WHAT NITRITE", "DOES"]} x={1175} y={320} boyut={104} />
      <Liste t={t} x={1185} y={540} aralik={112} boyut={40} isaret="onay" genislik={690} ogeler={[
        { bas: K(1, "pink color"), metin: "Pink color", renk: RENK.mercan },
        { bas: K(1, "tangy flavor"), metin: "Tangy flavor", renk: RENK.altin },
        { bas: K(1, "helps hold back"), metin: "Holds back some bacteria", renk: RENK.yesil },
      ]} />
    </>
  );
};

export default S05;
