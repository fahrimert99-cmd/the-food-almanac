// Sahne 17 — marul ve lahana: dış yaprakları ayır, ezik yerleri kes, çürüyeni at.
import React from "react";
import { Etiket, Kamera, Liste, RENK, SP, kameraYolu, kelimeZamani } from "../kutuphane";

const S17: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tDis = K(0, "remove the outermost"), tKes = K(1, "Cut away"), tAt = K(1, "throw out");
  return (
    <>
      <Kamera gorsel="tam/17" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [70, 50, 1790])}>
        <Etiket t={t} bas={K(0, "lettuce")} capa={[1250, 420]} konum={[1600, 300]} metin="CABBAGE" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "outermost")} capa={[590, 690]} konum={[330, 520]} metin="OUTER LEAF" renk={RENK.koyuYesil} />
        <Etiket t={t} bas={K(1, "bruised")} capa={[600, 620]} konum={[640, 440]} metin="DAMAGED SPOTS" renk={RENK.mercan} />
      </Kamera>
      <Liste t={t} x={70} y={90} aralik={82} boyut={36} ogeler={[
        { bas: tDis, metin: "Remove outer leaves" },
        { bas: tKes, metin: "Cut away bruises" },
        { bas: tAt, metin: "Throw out the rotten", renk: RENK.mercan },
      ]} />
    </>
  );
};

export default S17;
