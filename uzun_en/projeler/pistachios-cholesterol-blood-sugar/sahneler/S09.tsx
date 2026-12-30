// Sahne 9 — içindekiler ve tabaktan ittikleri.
import React from "react";
import { Etiket, Kamera, RENK, SP, AdimAkisi, kameraYolu, kelimeZamani } from "../kutuphane";

const S09: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/09" pencere={kameraYolu(t, s.sure, [20, 10, 1880], [100, 56, 1720])}>
        <Etiket t={t} bas={K(1, "what it contains")} capa={[700, 460]} konum={[400, 280]} metin="WHAT IT CONTAINS" renk={RENK.yesil} />
        <Etiket t={t} bas={K(1, "pushes off")} capa={[1430, 400]} konum={[1520, 190]} metin="WHAT IT PUSHES OFF" renk={RENK.mercan} />
      </Kamera>
      <AdimAkisi t={t} x={960} y={110} boyut={30} numarali={false} adimlar={[
        { bas: K(0, "simple idea"), metin: "A SIMPLE IDEA", renk: RENK.altin },
        { bas: K(0, "heart research"), metin: "HEART RESEARCH", renk: RENK.mercan },
      ]} />
    </>
  );
};
export default S09;
